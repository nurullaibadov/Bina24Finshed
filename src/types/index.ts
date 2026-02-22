export enum PropertyType {
    House = 'House',
    Apartment = 'Apartment',
    Villa = 'Villa',
    Office = 'Office',
    Land = 'Land',
    Commercial = 'Commercial',
}

export enum PropertyStatus {
    ForSale = 'ForSale',
    ForRent = 'ForRent',
    Sold = 'Sold',
    Rented = 'Rented',
}

export enum UserRole {
    User = 1,
    Agent = 2,
    Admin = 3,
}

export interface UserDto {
    id: number;
    firstName: string;
    lastName: string;
    fullName: string;
    email: string;
    role: string;
    phoneNumber?: string;
    profileImageUrl?: string;
    isEmailVerified: boolean;
    createdAt: string;
}

export interface PropertyImageDto {
    id: number;
    url: string;
    isMain: boolean;
}

export interface PropertyDto {
    id: number;
    title: string;
    description: string;
    type: string;
    status: string;
    price: number;
    currency: string;
    area: number;
    bedrooms: number;
    bathrooms: number;
    livingRooms: number;
    floor?: number;
    totalFloors?: number;
    buildYear?: number;
    hasBalcony: boolean;
    hasElevator: boolean;
    hasParking: boolean;
    isFurnished: boolean;
    city: string;
    district: string;
    neighborhood?: string;
    address: string;
    latitude?: number;
    longitude?: number;
    fullLocation?: string;
    viewCount: number;
    isFeatured: boolean;
    user: UserDto;
    images: PropertyImageDto[];
    createdAt: string;
    updatedAt?: string;
}

export interface PaginatedResponse<T> {
    items: T[];
    totalCount: number;
    pageNumber: number;
    pageSize: number;
    totalPages: number;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
}

export interface AuthResponseDto {
    token: string;
    refreshToken: string;
    user: UserDto;
}

export interface DashboardStatisticsDto {
    totalUsers: number;
    totalProperties: number;
    pendingProperties: number;
    featuredProperties: number;
    totalViews: number;
    userGrowth: { date: string; count: number }[];
    propertyStatusDistribution: { status: string; count: number }[];
}
