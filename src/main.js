// 1️⃣ Importa la función createApp de Vue
import { createApp } from "vue";

// 2️⃣ Importa el componente raíz (App.vue)
import App from "./App.vue";

// 3️⃣ Importa el enrutador (que manejará las vistas)
import router from "./router";

// 4️⃣ Importa Bootstrap (CSS y funcionalidades JS)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";

// 5️⃣ Importa tus propios estilos personalizados
import "./assets/css/theme.css";

// 6️⃣ Crea la aplicación, conecta el router y móntala al #app
createApp(App).use(router).mount("#app");
