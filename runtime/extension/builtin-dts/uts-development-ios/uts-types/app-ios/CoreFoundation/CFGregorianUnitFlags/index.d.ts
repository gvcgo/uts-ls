import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFGregorianUnitFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static unitsYears: CoreFoundation.CFGregorianUnitFlags
    static unitsMonths: CoreFoundation.CFGregorianUnitFlags
    static unitsDays: CoreFoundation.CFGregorianUnitFlags
    static unitsHours: CoreFoundation.CFGregorianUnitFlags
    static unitsMinutes: CoreFoundation.CFGregorianUnitFlags
    static unitsSeconds: CoreFoundation.CFGregorianUnitFlags
    static allUnits: CoreFoundation.CFGregorianUnitFlags
}