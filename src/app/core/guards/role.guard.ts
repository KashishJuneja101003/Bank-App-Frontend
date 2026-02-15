import { CanActivateFn } from "@angular/router";

export const roleGuard: CanActivateFn = (route) => {
  const requiredRole = route.data['role'];
  const userRole = localStorage.getItem('role');

  if (requiredRole && requiredRole !== userRole) {
    return false;
  }

  return true;
};
