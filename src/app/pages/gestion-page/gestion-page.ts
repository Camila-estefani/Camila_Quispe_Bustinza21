import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { MascotaService } from '../../services/mascota';

@Component({
  selector: 'app-gestion-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-page.html',
  styleUrl: './gestion-page.css'
})
export class GestionPage implements OnInit {
  @ViewChild('mascotaForm') mascotaForm!: NgForm;

  listaMascotas: any[] = [];
  idEditando: number | null = null;

  mascota = {
    nombre: '',
    especie: '',
    edad: null as number | null,
    nombre_dueno: ''
  };

  constructor(private mascotaService: MascotaService) {}

  ngOnInit(): void {
    this.cargarMascotas();
  }

  cargarMascotas(): void {
    this.mascotaService.getMascotas().subscribe({
      next: (data: any) => this.listaMascotas = data,
      error: (err: any) => console.error('Error al conectar:', err)
    });
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach(c => c.markAsTouched());
      return;
    }

    const datos = {
      nombre: this.mascota.nombre,
      especie: this.mascota.especie,
      edad: this.mascota.edad,
      nombre_dueno: this.mascota.nombre_dueno
    };

    console.log('Enviando:', datos);

    if (this.idEditando) {
      this.mascotaService.actualizarMascota(this.idEditando, datos).subscribe({
        next: () => { this.resetForm(); this.cargarMascotas(); },
        error: (err: any) => console.error('Error al actualizar:', err)
      });
    } else {
      this.mascotaService.agregarMascota(datos).subscribe({
        next: () => { this.resetForm(); this.cargarMascotas(); },
        error: (err: any) => console.error('Error al agregar:', err)
      });
    }
  }

  prepararEdicion(m: any): void {
    this.idEditando = m.id;
    this.mascota = {
      nombre: m.nombre,
      especie: m.especie,
      edad: m.edad,
      nombre_dueno: m.nombre_dueno
    };
  }

  borrar(id: number): void {
    if (confirm('¿Seguro de eliminar esta mascota?')) {
      this.mascotaService.eliminarMascota(id).subscribe(() => this.cargarMascotas());
    }
  }

  resetForm(): void {
    this.idEditando = null;
    this.mascota = { nombre: '', especie: '', edad: null, nombre_dueno: '' };
    if (this.mascotaForm) this.mascotaForm.resetForm();
  }
}
