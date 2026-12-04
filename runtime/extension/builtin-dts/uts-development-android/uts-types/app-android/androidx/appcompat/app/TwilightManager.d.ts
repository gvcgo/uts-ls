import Context from '../../../android/content/Context';
import TwilightState from '../../../androidx/appcompat/app/TwilightManager/TwilightState';
import Class from '../../../java/lang/Class';
import Location from '../../../android/location/Location';
import LocationManager from '../../../android/location/LocationManager';
export default class TwilightManager {
    public static class: Class<TwilightManager>;
    public constructor(param0: Context, param1: LocationManager);
    public isNight(): boolean;
    public static setInstance(param0: TwilightManager): void;
    public static getInstance(param0: Context): TwilightManager;
}
