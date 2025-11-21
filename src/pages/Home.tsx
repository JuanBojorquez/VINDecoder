import React, { useState, FormEvent } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonInput,
  IonButton,
  IonItem,
  IonText,
  IonLabel,
  IonListHeader,
  IonList,
  IonLoading,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
} from '@ionic/react';
import { carSportOutline, informationCircleOutline, shieldCheckmarkOutline } from 'ionicons/icons';
import { VehicleData } from '../types/vehicle.types';
import { validateVIN, formatVIN } from '../utils/vinValidator';
import vinService from '../services/vinService';
import './Home.css';

/**
 * Home Page Component
 * 
 * Main page of the VIN Decoder application that allows users to:
 * - Enter a Vehicle Identification Number (VIN)
 * - Validate the VIN format
 * - Decode the VIN to retrieve vehicle information
 * - Display detailed vehicle information in a structured format
 */
const Home: React.FC = () => {
  const [vin, setVin] = useState<string>('');
  const [vehicleData, setVehicleData] = useState<VehicleData | null>(null);
  const [error, setError] = useState<string>('');
  const [invalidChars, setInvalidChars] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  /**
   * Handles VIN input changes and validates in real-time
   */
  const handleVinChange = (value: string) => {
    const formattedVin = formatVIN(value);
    setVin(formattedVin);
    setError('');

    if (formattedVin.length > 0) {
      const validationResult = validateVIN(formattedVin);
      setInvalidChars(validationResult.invalidChars);
      
      if (!validationResult.isValid && formattedVin.length === 17) {
        setError(validationResult.errorMessage || 'Invalid VIN');
      }
    } else {
      setInvalidChars([]);
    }
  };

  /**
   * Handles the VIN decode form submission
   * Validates the VIN and calls the API to retrieve vehicle information
   */
  const handleDecode = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setVehicleData(null);

    const formattedVin = formatVIN(vin);
    const validationResult = validateVIN(formattedVin);

    if (!validationResult.isValid) {
      setError(validationResult.errorMessage || 'Invalid VIN format');
      setInvalidChars(validationResult.invalidChars);
      return;
    }

    setLoading(true);

    try {
      const data = await vinService.decodeVIN(formattedVin);
      setVehicleData(data);
      setInvalidChars([]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to decode VIN. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Renders the main vehicle information card
   */
  const renderMainVehicleInfo = () => {
    if (!vehicleData) return null;

    return (
      <IonCard className="vehicle-card">
        <IonCardHeader>
          <IonCardTitle className="card-title">
            <IonIcon icon={carSportOutline} className="title-icon" />
            Vehicle Information
          </IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonGrid>
            <IonRow>
              <IonCol size="12" sizeMd="6">
                <div className="info-item">
                  <span className="info-label">Manufacturer</span>
                  <span className="info-value">{vehicleData.manufacturer}</span>
                </div>
              </IonCol>
              <IonCol size="12" sizeMd="6">
                <div className="info-item">
                  <span className="info-label">Make</span>
                  <span className="info-value">{vehicleData.make}</span>
                </div>
              </IonCol>
            </IonRow>
            <IonRow>
              <IonCol size="12" sizeMd="6">
                <div className="info-item">
                  <span className="info-label">Model</span>
                  <span className="info-value">{vehicleData.model}</span>
                </div>
              </IonCol>
              <IonCol size="12" sizeMd="6">
                <div className="info-item">
                  <span className="info-label">Model Year</span>
                  <span className="info-value">{vehicleData.modelYear}</span>
                </div>
              </IonCol>
            </IonRow>
            <IonRow>
              <IonCol size="12" sizeMd="6">
                <div className="info-item">
                  <span className="info-label">Vehicle Type</span>
                  <span className="info-value">{vehicleData.vehicleType}</span>
                </div>
              </IonCol>
              <IonCol size="12" sizeMd="6">
                <div className="info-item">
                  <span className="info-label">Body Class</span>
                  <span className="info-value">{vehicleData.bodyClass}</span>
                </div>
              </IonCol>
            </IonRow>
          </IonGrid>
        </IonCardContent>
      </IonCard>
    );
  };

  /**
   * Renders additional vehicle information (excluding airbags)
   */
  const renderOtherInfo = () => {
    if (!vehicleData || !vehicleData.otherInformation) return null;

    const entries = Object.entries(vehicleData.otherInformation).filter(
      ([key]) => key !== 'airbags'
    );

    if (entries.length === 0) return null;

    return (
      <IonCard className="vehicle-card">
        <IonCardHeader>
          <IonCardTitle className="card-title">
            <IonIcon icon={informationCircleOutline} className="title-icon" />
            Additional Information
          </IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonList className="info-list">
            {entries.map(([key, value]) => (
              <IonItem key={key} lines="none" className="info-list-item">
                <IonLabel>
                  <div className="info-item">
                    <span className="info-label">{formatLabel(key)}</span>
                    <span className="info-value">{String(value) || 'N/A'}</span>
                  </div>
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        </IonCardContent>
      </IonCard>
    );
  };

  /**
   * Renders airbag information
   */
  const renderAirbagsInfo = () => {
    if (!vehicleData?.otherInformation?.airbags) return null;

    const airbagsEntries = Object.entries(vehicleData.otherInformation.airbags);

    if (airbagsEntries.length === 0) return null;

    return (
      <IonCard className="vehicle-card">
        <IonCardHeader>
          <IonCardTitle className="card-title">
            <IonIcon icon={shieldCheckmarkOutline} className="title-icon" />
            Airbag Information
          </IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonList className="info-list">
            {airbagsEntries.map(([key, value]) => (
              <IonItem key={key} lines="none" className="info-list-item">
                <IonLabel>
                  <div className="info-item">
                    <span className="info-label">{formatLabel(key)}</span>
                    <span className="info-value">{String(value) || 'N/A'}</span>
                  </div>
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        </IonCardContent>
      </IonCard>
    );
  };

  /**
   * Formats a camelCase or snake_case string into a readable label
   */
  const formatLabel = (key: string): string => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/_/g, ' ')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>VIN Decoder</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonLoading isOpen={loading} message="Decoding VIN..." />

        <div className="content-wrapper">
          <IonCard className="input-card">
            <IonCardContent>
              <form onSubmit={handleDecode}>
                <IonItem lines="none" className="vin-input-item">
                  <IonLabel position="stacked" className="input-label">
                    Vehicle Identification Number (VIN)
                  </IonLabel>
                  <IonInput
                    value={vin}
                    onIonInput={(e) => handleVinChange(e.detail.value || '')}
                    placeholder="Enter 17-character VIN"
                    minlength={17}
                    maxlength={17}
                    required
                    className="vin-input"
                  />
                </IonItem>

                {invalidChars.length > 0 && (
                  <IonText color="danger" className="error-text">
                    <small>
                      Invalid characters detected: <strong>{invalidChars.join(', ')}</strong>
                      <br />
                      VINs cannot contain I, O, or Q
                    </small>
                  </IonText>
                )}

                {error && (
                  <IonText color="danger" className="error-text">
                    <small>{error}</small>
                  </IonText>
                )}

                <IonButton
                  type="submit"
                  expand="block"
                  className="decode-button"
                  disabled={vin.length !== 17 || invalidChars.length > 0}
                >
                  Decode VIN
                </IonButton>
              </form>
            </IonCardContent>
          </IonCard>

          {renderMainVehicleInfo()}
          {renderOtherInfo()}
          {renderAirbagsInfo()}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
