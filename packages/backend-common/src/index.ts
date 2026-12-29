function required(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error(`Set the ${name} environment variable`);
    return value;
}

export const JWT_SECRET = required("JWT_SECRET");
