import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as Charts from 'Charts';

export class PlottableValue<Value>{
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static value<Value>(param1: SwiftUI.LocalizedStringKey, param2: Value): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static value<Value, S>(param1: S, param2: Value): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static value<Value>(param1: SwiftUI.Text, param2: Value): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static value<Value>(param1: SwiftUI.LocalizedStringKey, param2: Charts.ChartBinRange<Value>): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static value<Value, S>(param1: S, param2: Charts.ChartBinRange<Value>): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static value<Value>(param1: SwiftUI.Text, param2: Charts.ChartBinRange<Value>): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static value<Value>(param1: SwiftUI.LocalizedStringKey, param2: Swift.Range<Value>): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static value<Value, S>(param1: S, param2: Swift.Range<Value>): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static value<Value>(param1: SwiftUI.Text, param2: Swift.Range<Value>): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel unit
     * @paramLabel calendar
     */
    static value<Value = Foundation.Date>(param1: SwiftUI.LocalizedStringKey, param2: Foundation.Date, unit: Foundation.Calendar.Component, calendar: Foundation.Calendar): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel unit
     * @paramLabel calendar
     */
    static value<Value = Foundation.Date, S>(param1: S, param2: Foundation.Date, unit: Foundation.Calendar.Component, calendar: Foundation.Calendar): Charts.PlottableValue<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel unit
     * @paramLabel calendar
     */
    static value<Value = Foundation.Date>(param1: SwiftUI.Text, param2: Foundation.Date, unit: Foundation.Calendar.Component, calendar: Foundation.Calendar): Charts.PlottableValue<Value>;
}