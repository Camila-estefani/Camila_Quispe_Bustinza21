import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { MascotaService } from '../../services/mascota'; 

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './services-page.html', 
  styleUrl: './services-page.css'
})
export class ServicesPage implements OnInit {
  listaMascotas: any[] = [];
  // 1. Variable para saber qué ID estamos editando
  idEditando: number | null = null;

  constructor(private mascotaService: MascotaService) {}

  ngOnInit(): void {
    this.cargarMascotas();
  }

  cargarMascotas(): void {
    this.mascotaService.getMascotas().subscribe({
      next: (data: any) => {
        this.listaMascotas = data;
      },
      error: (err: any) => {
        console.error('Error al conectar:', err);
      }
    });
  }

  // 2. Esta función decide si GUARDA uno nuevo o ACTUALIZA uno viejo
  guardarCambios(nom: string, esp: string, eda: string, due: string) {
    if (!nom || !esp || !eda || !due) {
      alert('Por favor, completa todos los campos');
      return;
    }

    const datos = { 
      nombre: nom, 
      especie: esp, 
      edad: parseInt(eda), 
      nombre_dueno: due 
    };
    
    if (this.idEditando) {
      // Si hay un ID, llamamos a editar
      this.mascotaService.actualizarMascota(this.idEditando, datos).subscribe(() => {
        this.idEditando = null; // Limpiamos el modo edición
        this.cargarMascotas();
      });
    } else {
      // Si no hay ID, es uno nuevo
      this.mascotaService.agregarMascota(datos).subscribe(() => {
        this.cargarMascotas();
      });
    }
  }

  // 3. Sube los datos de la tabla a los cuadritos de texto
  prepararEdicion(m: any, nom: any, esp: any, eda: any, due: any) {
    this.idEditando = m.id;
    nom.value = m.nombre;
    esp.value = m.especie;
    eda.value = m.edad;
    due.value = m.nombre_dueno;
  }

  borrar(id: number): void {
    if(confirm('¿Seguro de eliminar esta mascota?')) {
      this.mascotaService.eliminarMascota(id).subscribe({
        next: () => {
          this.cargarMascotas();
        }
      });
    }
  }
} // <--- TODAS las funciones deben estar antes de esta llave