import { Routes } from '@angular/router';
import { Read } from './read/read';
import { Create } from './create/create';

export const routes: Routes = [
    {
        path:"",
        component:Read,
    },
    {
        path:"create_std",
        component:Create
    }

];
