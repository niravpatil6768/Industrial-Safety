import { Request, Response, NextFunction } from "express";

export function ensureAuth(req: Request, res: Response, next: NextFunction) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.status(401).json({ message: "Unauthorized" });
}

export function requireRole(role: string) {
    return (req: Request, res: Response, next: NextFunction) => {
        const userRole = (req.user as any).role;
        const allowedRoles = {
            admin: ['admin'],
            officer: ['admin', 'officer'],
            viewer: ['admin', 'viewer']
        };
        if (allowedRoles[role as keyof typeof allowedRoles]?.includes(userRole)) {
            return next();
        }
        res.status(403).json({ message: "Forbidden" });
    }
}
