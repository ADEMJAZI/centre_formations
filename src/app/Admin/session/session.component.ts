import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { data } from 'jquery';
import { Formateur } from 'src/app/models/Formateur';
import { Formation } from 'src/app/models/Formation';
import { SessionFormation } from 'src/app/models/SessionFormation';
import { FormateurService } from 'src/app/services/formateur.service';
import { FormationService } from 'src/app/services/formation.service';
import { SessionService } from 'src/app/services/session.service';

@Component({
  selector: 'app-session',
  templateUrl: './session.component.html',
  styleUrls: ['./session.component.css'],
})
export class SessionComponent {
  sessionForm!: FormGroup;
  formations: Formation[] = [];
  sessions: any[] = [];
  formateurs: Formateur[] = [];
  isloding = false;
  isFormateurloding = false;
  successMessage = '';
  errorMessage = '';
  filteredSessions: any[] = [];
editingSessionId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private sessionService: SessionService,
    private formateurService: FormateurService,
    private formationservice: FormationService
  ) {
    this.sessionForm = this.fb.group({
      formationId: ['', Validators.required],
      formateurId: [{ value: '', disabled: true }, Validators.required],
      date: ['', Validators.required],
      heure_deb: [
        '',
        [
          Validators.required,
          Validators.pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
        ],
      ],
      heure_fin: [
        '',
        [
          Validators.required,
          Validators.pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
        ],
      ],
    });
  }
  ngOnInit(): void {
    this.lodformation();
    this.loadSessions();
  }
  lodformation() {
    this.formationservice.getallformation().subscribe(
      (response: Formation[]) => {
        this.formations = response;
        console.log(this.formations);
      },
      (error) => {
        this.errorMessage = 'erreur de chargement des formations';
      }
    );
  }
  onformationChange(): void {
    const formationId = this.sessionForm.get('formationId')?.value;
    const formateurControl = this.sessionForm.get('formateurId');
    formateurControl?.reset();

    if (formationId) {
      formateurControl?.enable();
      this.lodformateur(formationId);
    } else {
      formateurControl?.disable();
      this.formateurs = [];
    }
  }

  private lodformateur(formationId: String): void {
    this.isFormateurloding = true;
    this.formateurs = [];

    this.formateurService.getFormateurByFormation(formationId).subscribe({
      next: (formateurs) => {
        this.isFormateurloding = false;


        this.formateurs = Array.isArray(formateurs) ? formateurs : [formateurs];
        console.log(this.formateurs)
        if (this.formateurs.length === 0) {
          this.sessionForm.get('formateurId')?.enable();
          this.errorMessage = 'No formateur available for this formation';
        }
      },
      error: (error) => {
        this.isFormateurloding = false;
        this.sessionForm.get('formateurId')?.disable();
        this.errorMessage = 'Error loading formateurs';
      },
    });
  }

  onSubmit(): void {
    if (!this.sessionForm.valid) {
      this.errorMessage = 'Please fill all required fields correctly';
      return;
    }

    this.isloding = true;
    this.successMessage = '';
    this.errorMessage = '';

    const sessionData = {
      ...this.sessionForm.value,
      date: new Date(this.sessionForm.value.date).toISOString(),
    };

    this.sessionService.createSession(sessionData).subscribe({
      next: (response: any) => {
        this.isloding = false;
        this.successMessage = response.message;
        this.sessionForm.reset();
      },
      error: (err: any) => {
        this.isloding = false;
        this.errorMessage = err.message || 'Failed to create session';
      },
    });
  }
  loadSessions(): void {
    this.sessionService.getSession().subscribe({
      next: (data) => {
        this.sessions = data.sessions || [];
        this.filteredSessions = [...this.sessions];
      },
      error: (err) => {
        this.errorMessage = 'Erreur de chargement des sessions';
      }
    });
  }

  onSearch(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();

    if (!searchTerm) {
      this.filteredSessions = [...this.sessions];
      return;
    }

    this.filteredSessions = this.sessions.filter((session) => {
      const formationName = session.formation?.name?.toLowerCase() || '';
      const formateurName = session.formateur?.firstName?.toLowerCase() || '';
      const formateurLastName = session.formateur?.lastName?.toLowerCase() || '';

      return (
        formationName.includes(searchTerm) ||
        formateurName.includes(searchTerm)||
        formateurLastName.includes(searchTerm)
      );
    });
  }

  onDeleteSession(id: String): void {
    this.sessionService.deleteSessionformation(id).subscribe({
      next: (response) => {
        this.successMessage = response.message;
        this.loadSessions();
      },
      error: (err) => {
        this.errorMessage = 'Failed to delete session';
      },
    });
  }
  onEditSession(session: any): void {
  this.editingSessionId = session._id;

  this.sessionForm.patchValue({
    formationId: session.formation?._id || '',
    formateurId: session.formateur?._id || '',
    date: session.startDate?.substring(0, 10) || '', // yyyy-mm-dd
    heure_deb: session.heure_deb || '',
    heure_fin: session.heure_fin || '',
  });

  // Trigger formateur load for the formation
  this.lodformateur(session.formation?._id || '');
}
updateSession(): void {
  if (!this.editingSessionId || !this.sessionForm.valid) {
    this.errorMessage = 'Veuillez remplir tous les champs correctement.';
    return;
  }

  const updatedSession = {
    ...this.sessionForm.getRawValue(), // pour récupérer formateurId même s'il est disabled
    date: new Date(this.sessionForm.value.date).toISOString()
  };

  this.sessionService.updateSession(this.editingSessionId, updatedSession).subscribe({
    next: (response: any) => {
      this.successMessage = response.message || 'Session mise à jour avec succès.';
      this.editingSessionId = null;
      this.sessionForm.reset();
      this.loadSessions();
    },
    error: (err: any) => {
      this.errorMessage = err.error?.message || 'Erreur lors de la mise à jour de la session.';
    }
  });
}


}
