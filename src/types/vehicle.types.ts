/**
 * Type definitions for VIN decoder application
 */

/**
 * Represents the main vehicle information structure
 */
export interface VehicleData {
  manufacturer: string;
  vehicleType: string;
  modelYear: string | number;
  make: string;
  model: string;
  bodyClass: string;
  otherInformation: OtherInformation;
}

/**
 * Additional vehicle information including airbag data
 */
export interface OtherInformation {
  airbags: AirbagsInformation;
  [key: string]: any;
}

/**
 * Airbag configuration and location information
 */
export interface AirbagsInformation {
  [key: string]: string | number | boolean;
}

/**
 * API response structure from VIN decoder endpoint
 */
export interface VinApiResponse {
  error?: string;
  manufacturer?: string;
  vehicleType?: string;
  modelYear?: string | number;
  make?: string;
  model?: string;
  bodyClass?: string;
  otherInformation?: OtherInformation;
}

/**
 * VIN validation result
 */
export interface VinValidationResult {
  isValid: boolean;
  invalidChars: string[];
  errorMessage?: string;
}

