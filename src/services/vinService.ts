import { VehicleData, VinApiResponse } from '../types/vehicle.types';

/**
 * Service class for VIN decoder API operations
 */
class VinService {
  private readonly apiUrl: string;

  constructor() {
    this.apiUrl = import.meta.env.VITE_DECODER_API_URL || '';
    
    if (!this.apiUrl) {
      console.warn('VITE_DECODER_API_URL is not configured in environment variables');
    }
  }

  /**
   * Decodes a VIN by calling the VIN decoder API
   * 
   * @param vin - The Vehicle Identification Number to decode
   * @returns Promise resolving to VehicleData
   * @throws Error if the API request fails or returns an error
   * 
   * @example
   * ```typescript
   * const vinService = new VinService();
   * try {
   *   const vehicleData = await vinService.decodeVIN('1HGBH41JXMN109186');
   *   console.log(vehicleData.make, vehicleData.model);
   * } catch (error) {
   *   console.error('Failed to decode VIN:', error.message);
   * }
   * ```
   */
  async decodeVIN(vin: string): Promise<VehicleData> {
    if (!this.apiUrl) {
      throw new Error('API URL is not configured. Please set VITE_DECODER_API_URL in your environment variables.');
    }

    try {
      const response = await fetch(`${this.apiUrl}?vin=${encodeURIComponent(vin)}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: VinApiResponse = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      // Transform API response to VehicleData
      return this.transformApiResponse(data);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred while decoding the VIN');
    }
  }

  /**
   * Transforms the API response into a structured VehicleData object
   * 
   * @param response - Raw API response
   * @returns Structured VehicleData object
   * @private
   */
  private transformApiResponse(response: VinApiResponse): VehicleData {
    return {
      manufacturer: response.manufacturer || 'N/A',
      vehicleType: response.vehicleType || 'N/A',
      modelYear: response.modelYear || 'N/A',
      make: response.make || 'N/A',
      model: response.model || 'N/A',
      bodyClass: response.bodyClass || 'N/A',
      otherInformation: response.otherInformation || { airbags: {} },
    };
  }
}

// Export a singleton instance
export const vinService = new VinService();
export default vinService;

