// src/services/authService.ts
type RegisterPayload = {
    name: string;
    email: string;
    password: string;
};

export async function registerUser(payload: RegisterPayload) {
    const { name, email, password } = payload;

    if (!name || !email || !password) {
        throw new Error("All fields are required");
    }

    // nanti diganti Firebase / API
    await new Promise(res => setTimeout(res, 1000));

    return {
        id: "123",
        email,
        name,
    };
}
