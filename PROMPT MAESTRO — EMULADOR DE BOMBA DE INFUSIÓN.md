# PROMPT MAESTRO — EMULADOR DE BOMBA DE INFUSIÓN

## 1. CONTEXTO DEL PROYECTO

Estoy desarrollando un **emulador web interactivo de una bomba de infusión hospitalaria**.

El proyecto nació como una aplicación web y fue creciendo progresivamente. Ya existe una cantidad importante de componentes visuales, contextos, reducers, acciones y estructuras de navegación, pero todavía falta terminar de conectar gran parte de la lógica para transformar la interfaz en una simulación funcional.

Uno de los principales problemas actuales no es la falta de capacidad para programar, sino que el proyecto creció hasta un punto en el que se perdió parte del **mapa mental del sistema**.

Por ese motivo, quiero reconstruir el proyecto de manera sistemática:

> **componente → función → comportamiento → conexiones → estado → lógica → integración**

Quiero documentar cada componente con explicaciones sencillas, como si tuviera que explicárselo a un niño de 12 años. Esto me permitirá comprender nuevamente el proyecto, detectar código redundante o sin uso, corregir errores y posteriormente poder explicar profesionalmente cómo construí el simulador.

---

# 2. OBJETIVO PRINCIPAL

El objetivo no es solamente construir una pantalla que parezca una bomba de infusión.

Quiero construir una **simulación funcional del comportamiento de una bomba de infusión**.

El sistema debe poder representar:

- encendido
- apagado
- autodiagnóstico
- configuración
- inserción de línea
- carga/cebado
- preparación
- infusión
- pausa
- detención
- finalización
- alarmas
- batería
- mensajes
- parámetros de infusión
- interacción mediante botones
- navegación mediante softkeys
- entrada de valores numéricos

La interfaz debe representar visualmente lo que ocurre en el estado interno del dispositivo.

---

# 3. CONCEPTO FUNDAMENTAL

La bomba debe entenderse como un sistema compuesto por cuatro grandes partes:

```text
                 BOMBA DE INFUSIÓN
                        │
        ┌───────────────┼───────────────┐
        │               │               │
     ESTADO          SIMULACIÓN       INTERFAZ
        │               │               │
        └───────────────┼───────────────┘
                        │
                    INTERACCIÓN
```

Conceptualmente:

```text
Usuario
   ↓
Botones
   ↓
Acciones
   ↓
Estado de la bomba
   ↓
Motor de simulación
   ↓
Pantalla
```

La pantalla no debe ser el cerebro.

La pantalla debe **mostrar lo que está ocurriendo**.

---

# 4. EL "CEREBRO" DEL SIMULADOR

El cerebro del sistema debe representar el estado y comportamiento de la bomba.

Conceptualmente:

```text
PumpCore
│
├── PumpState
├── SimulationEngine
├── InfusionEngine
├── AlarmSystem
├── BatterySystem
└── SimulationController
```

No necesariamente todos estos módulos tienen que crearse inmediatamente.

Primero se debe estudiar el código existente y determinar qué partes ya cumplen alguna de estas responsabilidades.

NO quiero rehacer el proyecto innecesariamente.

Quiero **reutilizar lo que ya funciona** y reorganizar únicamente aquello que sea necesario.

---

# 5. ESTADO DE LA BOMBA

Debe existir una representación central del estado del dispositivo.

Ejemplo conceptual:

```javascript
pumpState = {
  power: false,
  mode: "IDLE",
  infusionRate: 0,
  vtbi: 0,
  volumeInfused: 0,
  battery: 100,
  fluidLevel: 100,
  alarm: null,
  selectedField: null
}
```

Este ejemplo es conceptual y no debe implementarse automáticamente sin analizar primero el código existente.

El estado real debe surgir de las necesidades actuales del proyecto.

---

# 6. FLUJO PRINCIPAL DE LA BOMBA

La simulación debe poder evolucionar mediante estados.

Flujo conceptual:

```text
POWER OFF
    ↓
POWER ON
    ↓
SELF TEST
    ↓
INSERT LINE
    ↓
LOADING
    ↓
READY
    ↓
INFUSING
    ↓
PAUSED
    ↓
INFUSING
    ↓
STOP
```

También pueden existir caminos alternativos:

```text
INFUSING
    ↓
ALARM
    ↓
PAUSED / STOP
```

El objetivo es que el sistema se comporte como una **máquina de estados**, donde una acción provoca una transición de estado.

---

# 7. ARQUITECTURA VISUAL DE LA BOMBA

La pantalla física simulada debe mantener la estructura conceptual definida.

Representación:

```text
┌──────────────────────────────────────────────┐
│  💧                   FLUID                💧 │
├──────────────────────────────────────────────┤
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │              STATUS REGION             │  │
│  ├────────────────────────────────────────┤  │
│  │                                        │  │
│  │                                        │  │
│  │                                        │  │
│  │              WORKING REGION            │  │
│  │                                        │  │
│  │                                        │  │
│  │                                        │  │
│  │                                        │  │
│  │                                        │  │
│  ├─────────────────────────────┬──────────┤  │
│  │           MENSAJES (75%)    │ Battery  │  │
│  │                             │  (25%)   │  │
│  ├─────────┬────────┬─────────┬──────────┤  │
│  │   L1    │   L2   │   L3    │    L4    │  │
│  └─────────┴────────┴─────────┴──────────┘  │
└──────────────────────────────────────────────┘
      [▲]       [▲]       [▲]       [▲]
       │         │         │         │
   Softkey1   Softkey2  Softkey3  Softkey4
```

---

# 8. LCD

El LCD se divide conceptualmente en:

```text
LCD
│
├── StatusRegion
├── WorkingRegion
├── MessageRegion
└── SoftkeyLabels
```

---

# 9. STATUS REGION

Su función es mostrar información relacionada con el estado actual de la bomba.

Puede mostrar, según el estado:

- modo
- estado de infusión
- indicadores
- información operativa
- estados importantes del dispositivo

Debe ser principalmente una zona de visualización.

---

# 10. WORKING REGION

Es la zona principal de trabajo.

Aquí se muestran los datos que el operador necesita para controlar la infusión.

Ejemplos:

```text
Rate
VTBI
Volume Infused
Time
Drug
Dose
```

Debe cambiar dinámicamente según la función o pantalla actual.

---

# 11. MESSAGE REGION

Esta región está ubicada debajo de Working Region.

Tiene una división conceptual:

```text
┌─────────────────────────────┬──────────┐
│       MENSAJES 75%          │ Battery  │
│                             │   25%    │
└─────────────────────────────┴──────────┘
```

### 75% izquierda

Zona destinada a:

- mensajes
- advertencias
- instrucciones
- alarmas
- información operativa

### 25% derecha

Zona destinada exclusivamente al:

```text
BatteryCapacitySymbol
```

El indicador de batería forma parte de Message Region.

---

# 12. SOFTKEY LABELS

Debajo de Message Region se encuentran:

```text
L1 | L2 | L3 | L4
```

Estos labels están dentro del LCD.

Cada label indica qué acción realiza el botón físico situado debajo.

Ejemplo:

```text
┌────────┬────────┬────────┬────────┐
│  MENU  │   OK   │  BACK  │ START  │
└────────┴────────┴────────┴────────┘
    ↓        ↓        ↓        ↓
   [▲]      [▲]      [▲]      [▲]
```

Los labels son dinámicos y pueden cambiar según el contexto.

---

# 13. SOFTKEYS

Los botones físicos están:

- fuera del LCD
- inmediatamente debajo del LCD
- alineados con L1, L2, L3 y L4

Su función depende del label que aparece encima.

Por lo tanto:

```text
Softkey1 ↔ L1
Softkey2 ↔ L2
Softkey3 ↔ L3
Softkey4 ↔ L4
```

El botón no debería decidir por sí mismo qué significa su acción.

La lógica debe provenir del sistema de estado/acciones.

---

# 14. INDICADORES

Entre los componentes existentes se encuentran:

```text
BatteryCapacitySymbol.jsx
ChargeIndicator.jsx
LineFlowIndicator.jsx
FluidDrop.jsx
FluidIndicators.jsx
```

Estos componentes deben considerarse principalmente elementos visuales.

Su función ideal es:

```text
recibir estado
     ↓
representarlo visualmente
```

No deberían contener la lógica principal del dispositivo.

---

# 15. TECLADO NUMÉRICO

Existe:

```text
NumericKeys.jsx
```

que utiliza:

```text
ButtonNumeric.jsx
```

El `ButtonNumeric` es un atom.

Su responsabilidad es representar una tecla individual.

Recibe:

```text
label
onClick
disabled
size
```

El botón no decide qué hacer.

Cuando se presiona:

```text
ButtonNumeric
     ↓
onClick
```

La lógica está en `NumericKeys`.

---

# 16. FUNCIONAMIENTO DE NUMERICKEYS

`NumericKeys.jsx` controla la entrada numérica.

Utiliza:

```text
DeviceContext
SelectionContext
```

Obtiene:

```text
isOn
loading
shuttingDown
selectedField
inputBuffer
setInputBuffer
applyInput
```

El teclado solamente está activo cuando:

```text
isOn
AND
NOT loading
AND
NOT shuttingDown
```

---

# 17. ENTRADA NUMÉRICA

Cuando se presiona una tecla:

```text
Usuario
 ↓
ButtonNumeric
 ↓
handleKeyPress()
```

Después:

```text
CLEAR → handleClear()
.     → handleDecimal()
0-9   → handleNumber()
```

---

# 18. VALIDACIÓN DE CAMPOS

`NumericKeys` tiene configuraciones conceptuales para diferentes campos:

```text
rate
vtbi
volumeInfused
```

Ejemplo:

```text
rate
máximo de dígitos: 3
decimales: 1
mínimo: 0.1
máximo: 999.9
```

Esto permite que la entrada sea diferente dependiendo del campo seleccionado.

---

# 19. INPUT BUFFER

El usuario no necesariamente modifica directamente el valor definitivo.

Primero se utiliza:

```text
inputBuffer
```

Conceptualmente:

```text
Usuario presiona 1
       ↓
inputBuffer = "1"

Usuario presiona 2
       ↓
inputBuffer = "12"

Usuario presiona .
       ↓
inputBuffer = "12."

Usuario presiona 5
       ↓
inputBuffer = "12.5"
```

Luego:

```text
applyInput()
```

confirma el valor.

---

# 20. CONTEXTOS EXISTENTES

El proyecto contiene:

```text
DeviceContext.jsx
SelectionContext.jsx
SoftkeysContext.jsx
```

Estos contextos son fundamentales para entender el estado global.

### DeviceContext

Debe representar información general del dispositivo.

Ejemplo conceptual:

```text
isOn
loading
shuttingDown
```

### SelectionContext

Maneja:

```text
selectedField
inputBuffer
applyInput
```

### SoftkeysContext

Maneja el estado y comportamiento de los softkeys.

---

# 21. SOFTKEYS: ARQUITECTURA EXISTENTE

Actualmente existe:

```text
actions/
└── softkeys.actions.js

contexts/
└── SoftkeysContext.jsx

initialStates/
└── softkeys.initialState.js

reducer/
└── softkeys.reducer.js
```

Esto indica que el proyecto ya tiene una arquitectura basada en:

```text
Initial State
      ↓
Context
      ↓
Action
      ↓
Reducer
      ↓
Nuevo Estado
      ↓
UI
```

Esta estructura debe estudiarse antes de crear otra solución.

---

# 22. WORKING STEPS

Actualmente existen:

```text
CloseStep.jsx
InfusingStep.jsx
InsertStep.jsx
LoadingStep.jsx
```

Estos componentes pueden representar diferentes estados o etapas del proceso de infusión.

Conceptualmente:

```text
INSERT
   ↓
LOADING
   ↓
INFUSING
   ↓
CLOSE
```

Antes de crear una nueva máquina de estados, analizar si estos componentes ya cumplen esa función.

---

# 23. ATOMIC DESIGN

El proyecto está organizado utilizando una estructura similar a Atomic Design:

```text
atoms
molecules
organisms
layouts
pages
```

Ejemplos:

### Atoms

```text
ButtonNumeric
SoftkeyButton
Start
Stop
Insert
Close
OnOff
Select
Silence
BatteryCapacitySymbol
```

### Molecules

```text
NumericKeys
SoftkeysGroup
MessageRegion
StatusRegion
WorkingRegion
FluidDrop
```

### Organisms

```text
ControlPanel
FluidIndicators
Footer
Lcd
Navigation
```

La intención es que los componentes pequeños sean reutilizables y los componentes superiores los combinen.

---

# 24. ESTRUCTURA ACTUAL DEL PROYECTO

La estructura relevante es:

```text
frontend/
└── src/
    ├── actions/
    │   └── softkeys.actions.js
    │
    ├── components/
    │   ├── atoms/
    │   │   ├── Botones Individuales/
    │   │   ├── Indicadores/
    │   │   ├── StatusRegion/
    │   │   └── Working/
    │   │
    │   ├── molecules/
    │   │   ├── ActionButtonDos.jsx
    │   │   ├── ActionButtonsUno.jsx
    │   │   ├── FluidDrop.jsx
    │   │   ├── MessageRegion.jsx
    │   │   ├── NumericKeys.jsx
    │   │   ├── SoftkeysGroup.jsx
    │   │   ├── StatusRegion.jsx
    │   │   └── WorkingRegion.jsx
    │   │
    │   ├── organisms/
    │   │   ├── ControlPanel.jsx
    │   │   ├── FluidIndicators.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Lcd.jsx
    │   │   └── Navigation.jsx
    │   │
    │   └── layouts/
    │
    ├── contexts/
    │   ├── DeviceContext.jsx
    │   ├── SelectionContext.jsx
    │   └── SoftkeysContext.jsx
    │
    ├── initialStates/
    │   └── softkeys.initialState.js
    │
    ├── reducer/
    │   └── softkeys.reducer.js
    │
    └── pages/
```

---

# 25. BACKEND

Actualmente existe:

```text
backend/
└── farmacos/
    ├── analgesicos_sedantes.json
    ├── antibioticos.json
    ├── anticoagulantes.json
    ├── cardiovasculares.json
    ├── genericos.json
    ├── hemoderivados.json
    └── oncologicos.json
```

Estos archivos representan datos farmacológicos.

No asumir que el backend debe contener el "cerebro" de la bomba.

Para la simulación interactiva, gran parte del comportamiento puede vivir en el frontend.

El backend puede utilizarse para proporcionar:

- fármacos
- protocolos
- datos clínicos
- configuraciones
- información persistente

---

# 26. SQL RELACIONAL

No introducir SQL simplemente porque el proyecto tenga backend.

Primero determinar qué información necesita persistencia.

SQL relacional tendría sentido para almacenar, por ejemplo:

```text
usuarios
simulaciones
sesiones
protocolos
medicamentos
categorías
resultados
evaluaciones
historial
```

Los JSON existentes pueden continuar utilizándose mientras sean suficientes.

La base de datos debe incorporarse cuando exista una necesidad real de persistencia y relaciones.

---

# 27. SEPARACIÓN DE RESPONSABILIDADES

Quiero mantener una separación clara:

```text
UI
↓
muestra información

INPUT
↓
genera eventos

STATE
↓
mantiene información

ENGINE
↓
simula comportamiento

BACKEND
↓
proporciona/persiste datos
```

No mezclar indiscriminadamente estas responsabilidades.

---

# 28. SOLID

Aplicar SOLID progresivamente, sin rehacer todo el proyecto.

### S — Single Responsibility

Cada componente debe tener una responsabilidad clara.

Ejemplo:

```text
BatteryCapacitySymbol
```

debe mostrar batería.

No debería:

- calcular toda la simulación
- controlar alarmas
- modificar directamente múltiples estados.

---

### O — Open/Closed

El sistema debe poder extenderse sin modificar constantemente componentes existentes.

Ejemplo:

Agregar:

```text
AlarmStep
PauseStep
```

sin romper:

```text
InsertStep
LoadingStep
InfusingStep
```

---

### L — Liskov

Cuando exista una abstracción común, sus implementaciones deben poder comportarse de manera compatible.

---

### I — Interface Segregation

Un componente no debe recibir información que no necesita.

Por ejemplo:

```text
BatteryCapacitySymbol
```

solo debería necesitar la información necesaria para representar la batería.

---

### D — Dependency Inversion

La UI debería depender del estado/interfaz que necesita, no de detalles internos de la lógica.

---

# 29. MAPA MENTAL

El objetivo fundamental del proyecto es poder comprender el siguiente flujo:

```text
                    ┌─────────────┐
                    │    USER     │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   INPUT     │
                    │ Softkeys    │
                    │ NumericKeys │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   ACTIONS   │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │    STATE    │
                    │  Context /  │
                    │   Reducer   │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │    ENGINE   │
                    │ Simulation  │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   DISPLAY   │
                    │     LCD     │
                    └─────────────┘
```

Este flujo debe convertirse en el mapa mental principal del proyecto.

---

# 30. MÉTODO DE DOCUMENTACIÓN

Voy a revisar el proyecto componente por componente.

Para cada componente utilizar esta estructura:

## Nombre

```text
ButtonNumeric.jsx
```

## Tipo

```text
Atom / Molecule / Organism / Context / Reducer / Action
```

## ¿Qué es?

Explicación extremadamente sencilla.

## ¿Para qué sirve?

Explicación de su responsabilidad.

## ¿Qué recibe?

Props, estado, contexto, etc.

## ¿Qué produce?

Qué renderiza o qué modifica.

## ¿Con quién se conecta?

Componentes, contexts, reducers, actions, etc.

## ¿Quién lo utiliza?

Componente padre.

## ¿Qué ocurre cuando interactúo con él?

Explicar el flujo completo.

## ¿Forma parte del cerebro?

Determinar si pertenece a:

```text
UI
INPUT
STATE
ENGINE
DATA
```

## Estado actual

Determinar:

```text
FUNCIONA
FUNCIONA PARCIALMENTE
NO FUNCIONA
REDUNDANTE
NO UTILIZADO
PENDIENTE
```

## Problemas encontrados

Registrar errores o comportamientos incorrectos.

## Próximo paso

Definir qué debe hacerse después.

---

# 31. EJEMPLO DE DOCUMENTACIÓN

## ButtonNumeric.jsx

Explicación simple:

> Es una tecla individual del teclado de la bomba. No sabe qué significa el número que tiene. Solamente muestra el número y avisa cuando alguien lo presiona.

Conexión:

```text
ButtonNumeric
      ↓
NumericKeys
```

Cuando se presiona:

```text
ButtonNumeric
      ↓
onClick
      ↓
NumericKeys
      ↓
handleKeyPress
```

El botón es principalmente UI/Input.

No es el cerebro.

---

# 32. EJEMPLO DE NUMERICKEYS

Explicación simple:

> NumericKeys es el encargado de juntar todos los botones numéricos y decidir qué significa cada tecla.

Flujo:

```text
ButtonNumeric
      ↓
NumericKeys
      ↓
handleKeyPress
      ↓
handleNumber
      ↓
inputBuffer
      ↓
applyInput
      ↓
SelectionContext
```

NumericKeys tiene más responsabilidad lógica que ButtonNumeric.

---

# 33. REGLA PARA REVISAR EL PROYECTO

No modificar código inmediatamente.

Primero:

```text
1. Leer
2. Comprender
3. Documentar
4. Identificar conexiones
5. Detectar problemas
6. Probar
7. Corregir
8. Refactorizar
9. Documentar nuevamente
```

No eliminar código simplemente porque parece innecesario.

Primero comprobar si está siendo utilizado.

---

# 34. OBJETIVO FINAL

El proyecto debe llegar a un punto donde pueda explicar:

```text
¿Qué ocurre cuando enciendo la bomba?
¿Qué ocurre cuando presiono START?
¿Qué ocurre cuando ingreso 2.5?
¿Dónde se guarda ese valor?
¿Quién decide si es válido?
¿Quién cambia el estado?
¿Quién actualiza la pantalla?
¿Qué ocurre si aparece una alarma?
¿Qué ocurre si queda poca batería?
¿Qué ocurre cuando termina la infusión?
```

Y poder seguir cada respuesta desde:

```text
BOTÓN
 ↓
EVENTO
 ↓
ACTION
 ↓
STATE
 ↓
SIMULATION
 ↓
DISPLAY
```

---

# 35. PRINCIPIO FUNDAMENTAL DEL DESARROLLO

No quiero construir código solamente para que "funcione".

Quiero poder responder:

> **¿Por qué existe este componente?**

> **¿Qué responsabilidad tiene?**

> **¿De quién depende?**

> **¿Quién depende de él?**

> **¿Qué información recibe?**

> **¿Qué información modifica?**

> **¿Qué ocurre si lo elimino?**

> **¿Qué parte del sistema representa?**

Si no puedo responder esas preguntas, primero debo comprender y documentar el componente antes de modificarlo.

---

# 36. VISIÓN FINAL

El objetivo final es que el proyecto deje de sentirse como:

```text
muchos archivos + muchos componentes + código desconectado
```

y pase a sentirse como:

```text
                 BOMBA
                   │
          ┌────────┴────────┐
          │                 │
        INPUT             DISPLAY
          │                 │
          ▼                 ▲
        ACTION              │
          │                 │
          ▼                 │
        STATE ───────► ENGINE
          │                 │
          └─────────────────┘
```

La meta no es memorizar todos los archivos.

La meta es comprender **cómo fluye la información por el sistema**.

Una vez comprendido ese flujo, los componentes individuales dejan de ser piezas aisladas y pasan a formar parte de un único sistema mental.

---

# 37. REGLA DE ORO DEL PROYECTO

**Primero entender.  
Después documentar.  
Después corregir.  
Después conectar.  
Finalmente refactorizar.**

No intentar terminar el 80% restante de golpe.

Construir el simulador progresivamente, siguiendo el flujo real de la bomba y registrando cada pieza para conservar permanentemente el mapa mental de la arquitectura.