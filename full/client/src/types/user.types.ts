export interface User {
    _id: string;
    username: string;
    email: string;
    bio?: string;
    sosialLinks?: {
        facebook?: string;
        twitter?: string;
        instagram?: string;
    };
    avatarUrl?: string;
    isActive?: string;
    __v?: number;
    createdAt: Date;
    updatedAt: Date;
}