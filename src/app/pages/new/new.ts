import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { SeriesService } from '../../services/series';

type NewForm = FormGroup;

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class NewComponent {
  message = '';
  sending = false;

  form: NewForm;

  constructor(
    private fb: FormBuilder,
    private seriesService: SeriesService,
    private router: Router
  ) {
    this.form = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      directora: ['', [Validators.required]],
      puntuacion: [0, [Validators.required, Validators.min(0), Validators.max(10)]],
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.sending = true;
    this.message = '';

    const payload: any = {
      title: this.form.get('titulo')?.value ?? '',
      channel: this.form.get('directora')?.value ?? '',
      rating: Number(this.form.get('puntuacion')?.value),
    };

    this.seriesService.create(payload).subscribe({
      next: (resp: any) => {
        const id = resp?.id ?? resp?.data?.id ?? resp?.result?.id;
        this.message = `Serie creada. ID devuelto: ${id ?? '(sin id)'}`;

        setTimeout(() => this.router.navigate(['/home']), 1200);
        this.sending = false;
      },
      error: () => {
        this.message = 'Error al crear la serie';
        this.sending = false;
      },
    });
  }
}
