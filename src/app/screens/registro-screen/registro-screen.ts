import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { Router } from '@angular/router';
import { UsuariosService } from '../../services/usuarios-service';
import { CdkOverlayOrigin } from "@angular/cdk/overlay";

@Component({
  selector: 'app-registro-screen',
  imports: [
    ...SHARED_IMPORTS,
],
  templateUrl: './registro-screen.html',
  styleUrl: './registro-screen.scss',
})
export class RegistroScreen implements OnInit {

  /* =========================
     Estado
     ========================= */
  public user: any = {};
  public errors: any = {};
  public isLoading = false;

  /* Password */
  public hide_1 = true;
  public inputType_1: 'password' | 'text' = 'password';

  /* Confirmar Password */
  public hide_2 = true;
  public inputType_2: 'password' | 'text' = 'password';

  /* Edades */
  public edades: Array<{ value: number }> = [];

  /* Grados de estudio */
  public grados: Array<{ value: string }> = [];

  /* Estados del país */
  public estados: Array<{ value: string }> = [];

  constructor(
    private readonly router: Router,
    private usuariosService: UsuariosService
  ) {}

  ngOnInit(): void {
    // Initialization logic here
    //Vincular el esquema de usuario del servicio para inicializar el objeto user con las propiedades necesarias para el formulario de registro.
    // Esto asegura que el objeto user tenga la estructura correcta y facilita la validación posterior.
    this.user = this.usuariosService.esquemaUser();

    // Se inicia el array de edades para el select del formulario de registro.
    this.llenarArrayEdades();

    // Se inicia el array de grados de estudios para el select del formulario de registro.
    this.llenarArrayGrados();

    // Se inicia el array de estados del pais para el select del formulario de registro.
    this.llenarArrayEstados();


  }

  private llenarArrayEdades(): void {
    // Igual a su lógica original (18..80)
    this.edades = Array.from({ length: 63 }, (_, i) => ({ value: i + 18 }));
  }

  private llenarArrayGrados(): void {
    this.grados = [
      { value: 'Preparatoria' },
      { value: 'Licenciatura' },
      { value: 'Maestría' },
      { value: 'Doctorado' }
    ];
  }

  private llenarArrayEstados(): void {
    this.estados = [
      { value: 'Aguascalientes' },
      { value: 'Baja California' },
      { value: 'Baja California Sur' },
      { value: 'Campeche' },
      { value: 'Coahuila' },
      { value: 'Colima' },
      { value: 'Chiapas' },
      { value: 'Chihuahua' },
      { value: 'Ciudad de México' },
      { value: 'Durango' },
      { value: 'Guanajuato' },
      { value: 'Guerrero' },
      { value: 'Hidalgo' },
      { value: 'Jalisco' },
      { value: 'México' },
      { value: 'Michoacán' },
      { value: 'Morelos' },
      { value: 'Nayarit' },
      { value: 'Nuevo León' },
      { value: 'Oaxaca' },
      { value: 'Puebla' },
      { value: 'Querétaro' },
      { value: 'Quintana Roo' },
      { value: 'San Luis Potosí' },
      { value: 'Sinaloa' },
      { value: 'Sonora' },
      { value: 'Tabasco' },
      { value: 'Tamaulipas' },
      { value: 'Tlaxcala' },
      { value: 'Veracruz' },
      { value: 'Yucatán' },
      { value: 'Zacatecas' }
    ];
  }

  public terminosCondiciones(): void {
    // Aquí puede abrir modal / navegar / etc.
    alert('Aquí se mostrarán los Términos y Condiciones.');
  }

  public registrar(): void {
    // Lógica de registro aquí
    if (this.isLoading) return;

    // 1) Validación centralizada en UsuariosService
    this.errors = this.usuariosService.validarUsuario(this.user);

    // 2) Sin jQuery: si hay errores, se detiene
    if (Object.keys(this.errors).length > 0) return;

    // 3) Registro
    this.isLoading = true;

    //TODO: Aquí se llamaría al método de registro del servicio, pasando el objeto user.
    //TODO: Luego, se manejaría la respuesta (éxito o error) para mostrar mensajes al usuario o navegar a otra pantalla.

  }

  public goLogin(): void {
    this.router.navigate(['']); // ajuste según su app
  }

  public showPassword(): void {
    this.hide_1 = !this.hide_1;
    this.inputType_1 = this.hide_1 ? 'password' : 'text';
  }

  public showConfirmPassword(): void {
    this.hide_2 = !this.hide_2;
    this.inputType_2 = this.hide_2 ? 'password' : 'text';
  }

  public noSpaces(event: KeyboardEvent): void {
    if (event.key === ' ') {
      event.preventDefault();
    }
  }

  public onlyAlphanumeric(event: KeyboardEvent): void {
    const regex = /^[a-zA-Z0-9 ]$/;
    if (!regex.test(event.key) && event.key !== 'Backspace') {
      event.preventDefault();
    }
  }

  public onlyText(event: KeyboardEvent): void {
    const regex = /^[a-zA-Z\s]$/;
    if (!regex.test(event.key) && event.key !== 'Backspace') {
      event.preventDefault();
    }
  }


}
