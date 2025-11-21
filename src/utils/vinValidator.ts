import { VinValidationResult } from '../types/vehicle.types';

/**
 * VIN validation constants and utilities
 */
const VIN_LENGTH = 17;
const INVALID_CHAR_REGEX = /[^A-HJ-NPR-Z0-9]/gi;
const VALID_VIN_REGEX = /^[A-HJ-NPR-Z0-9]{17}$/;

/**
 * Validates a Vehicle Identification Number (VIN)
 * 
 * VINs must be exactly 17 characters long and can only contain:
 * - Letters A-H, J-N, P, R-Z (excluding I, O, Q to avoid confusion with numbers)
 * - Numbers 0-9
 * 
 * @param vin - The VIN string to validate
 * @returns VinValidationResult object containing validation status and any invalid characters
 * 
 * @example
 * ```typescript
 * const result = validateVIN('1HGBH41JXMN109186');
 * if (result.isValid) {
 *   console.log('VIN is valid');
 * }
 * ```
 */
export const validateVIN = (vin: string): VinValidationResult => {
  if (!vin || vin.length === 0) {
    return {
      isValid: false,
      invalidChars: [],
      errorMessage: 'VIN cannot be empty',
    };
  }

  if (vin.length !== VIN_LENGTH) {
    return {
      isValid: false,
      invalidChars: [],
      errorMessage: `VIN must be exactly ${VIN_LENGTH} characters`,
    };
  }

  const invalidCharsFound = vin.match(INVALID_CHAR_REGEX);
  const hasInvalidChars = invalidCharsFound && invalidCharsFound.length > 0;

  if (hasInvalidChars) {
    return {
      isValid: false,
      invalidChars: invalidCharsFound || [],
      errorMessage: `Invalid characters found: ${invalidCharsFound?.join(', ')}`,
    };
  }

  const isValid = VALID_VIN_REGEX.test(vin);

  return {
    isValid,
    invalidChars: [],
    errorMessage: isValid ? undefined : 'Invalid VIN format',
  };
};

/**
 * Formats a VIN string by converting to uppercase and removing whitespace
 * 
 * @param vin - The VIN string to format
 * @returns Formatted VIN string
 */
export const formatVIN = (vin: string): string => {
  return vin.toUpperCase().trim();
};

