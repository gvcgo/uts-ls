import * as CoreLocation from 'CoreLocation';
import * as WeatherKit from 'WeatherKit';

export class WeatherService{
    static shared: WeatherKit.WeatherService
    attribution: WeatherKit.WeatherAttribution
    constructor();
    /**
     * @paramLabel for
     */
    weather(_for: CoreLocation.CLLocation): WeatherKit.Weather;
    /**
     * @paramLabel for
     * @paramLabel including
     */
    weather<T>(_for: CoreLocation.CLLocation, including: WeatherKit.WeatherQuery<T>): T;
    /**
     * @paramLabel for
     * @paramLabel including
     * @paramLabel _
     */
    weather<T1, T2>(_for: CoreLocation.CLLocation, including: WeatherKit.WeatherQuery<T1>, param3: WeatherKit.WeatherQuery<T2>): [T1, T2];
    /**
     * @paramLabel for
     * @paramLabel including
     * @paramLabel _
     * @paramLabel _
     */
    weather<T1, T2, T3>(_for: CoreLocation.CLLocation, including: WeatherKit.WeatherQuery<T1>, param3: WeatherKit.WeatherQuery<T2>, param4: WeatherKit.WeatherQuery<T3>): [T1, T2, T3];
    /**
     * @paramLabel for
     * @paramLabel including
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    weather<T1, T2, T3, T4>(_for: CoreLocation.CLLocation, including: WeatherKit.WeatherQuery<T1>, param3: WeatherKit.WeatherQuery<T2>, param4: WeatherKit.WeatherQuery<T3>, param5: WeatherKit.WeatherQuery<T4>): [T1, T2, T3, T4];
    /**
     * @paramLabel for
     * @paramLabel including
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    weather<T1, T2, T3, T4, T5>(_for: CoreLocation.CLLocation, including: WeatherKit.WeatherQuery<T1>, param3: WeatherKit.WeatherQuery<T2>, param4: WeatherKit.WeatherQuery<T3>, param5: WeatherKit.WeatherQuery<T4>, param6: WeatherKit.WeatherQuery<T5>): [T1, T2, T3, T4, T5];
    /**
     * @paramLabel for
     * @paramLabel including
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    weather<T1, T2, T3, T4, T5, T6>(_for: CoreLocation.CLLocation, including: WeatherKit.WeatherQuery<T1>, param3: WeatherKit.WeatherQuery<T2>, param4: WeatherKit.WeatherQuery<T3>, param5: WeatherKit.WeatherQuery<T4>, param6: WeatherKit.WeatherQuery<T5>, param7: WeatherKit.WeatherQuery<T6>): [T1, T2, T3, T4, T5, T6];
}