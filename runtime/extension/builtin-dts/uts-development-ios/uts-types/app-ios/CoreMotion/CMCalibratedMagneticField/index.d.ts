import * as CoreMotion from 'CoreMotion';

/**
 * Calibrated magnetic field data and an estimate of the accuracy of the calibration.
 */
export class CMCalibratedMagneticField{
    /**
     * Initializes the magnetic field to the specified set of values. 
     */
    constructor();
    /**
     * Initializes the magnetic field to the specified set of values. 
     * @paramLabel field
     * @paramLabel accuracy
     */
    constructor(field: CoreMotion.CMMagneticField, accuracy: CoreMotion.CMMagneticFieldCalibrationAccuracy);
}