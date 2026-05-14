# 📋 Gestor de Tareas MERN v2
**Grupo 8** | Juan David Paz · Deiby Alejandro Rodriguez · Ronny Mauricio

Stack MERN con recordatorios por correo, prioridades, categorías y filtros.

---

## 🚀 Instalación

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend (segunda terminal)
```bash
cd frontend
npm install
npm run dev
```

---

## 📧 Configurar recordatorios por correo (Gmail)

### Paso 1 — Activar verificación en dos pasos
1. Ve a https://myaccount.google.com/security
2. Activa "Verificación en dos pasos"

### Paso 2 — Crear contraseña de aplicación
1. Ve a https://myaccount.google.com/apppasswords
2. Selecciona "Correo" y "Windows"
3. Copia el código de 16 caracteres que aparece

### Paso 3 — Pegar en el .env
Abre `backend/.env` y reemplaza:
```
EMAIL_USER=tucorreo@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx
```
Con tu correo y el código del paso 2.

Reinicia el backend y ¡listo! 🎉

---

## ✨ Funcionalidades
- ✅ Crear, completar y eliminar tareas
- 🔴🟡🟢 Prioridad Alta / Media / Baja
- 📁 Categorías personalizadas
- ⏰ Fecha límite con cuenta regresiva
- 📧 Recordatorio automático por correo 1 hora antes
- 📊 Estadísticas y barra de progreso
- 🔍 Filtros por prioridad, categoría y estado
