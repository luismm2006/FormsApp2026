import { Route } from "@angular/router";
import { Login } from "./login/login";
import { Register } from "./register/register";

export const AUTH_ROUTES : Route[] = [
    { path: 'login', component: Login},
    // Register
    { path: "registro", component: Register}
]