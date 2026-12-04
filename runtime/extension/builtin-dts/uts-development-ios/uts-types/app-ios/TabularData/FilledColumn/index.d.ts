import * as TabularData from 'TabularData';
import * as Base from 'Base';
import * as Swift from 'Swift';

/**
 * A view on a column that replaces missing elements with a default value.
 */
export class FilledColumn<Base>{
    /**
     * The name of the column.
     */
    name: Swift.String
    /**
     * The index of the initial element in the column.
     */
    startIndex: Base.Index
    /**
     * The index of the final element in the column.
     */
    endIndex: Base.Index
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Base>(after: Base.Index): Base.Index;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<Base>(before: Base.Index): Base.Index;
    /**
     * Generates a categorical summary of the filled column’s elements, including default values.
     */
    summary<Base, Base.WrappedElement>(): TabularData.CategoricalSummary<Base.WrappedElement>;
    /**
     * Returns the minimum element in the sequence, using the given predicate as
 
the comparison between elements.
     */
    min<Base, Base.WrappedElement>(): Base.WrappedElement;
    /**
     * Returns the maximum element in the sequence, using the given predicate
 
as the comparison between elements.
     */
    max<Base, Base.WrappedElement>(): Base.WrappedElement;
    /**
     * Returns the index of the element with the lowest value.
     */
    argmin<Base, Base.WrappedElement>(): Base.Index;
    /**
     * Returns the index of the element with the highest value.
     */
    argmax<Base, Base.WrappedElement>(): Base.Index;
    /**
     * Returns the sum of the floating-point column’s elements.
     */
    sum<Base, Base.WrappedElement>(): Base.WrappedElement;
    /**
     * Returns the mean average of the floating-point column’s elements.
     */
    mean<Base, Base.WrappedElement>(): Swift.Double;
    /**
     * Returns the standard deviation of the floating-point column’s elements.
     * @paramLabel deltaDegreesOfFreedom
     */
    standardDeviation<Base, Base.WrappedElement>(deltaDegreesOfFreedom: Swift.Int): Swift.Double;
    /**
     * Returns the sum of the floating-point column’s elements.
     */
    sum<Base, Base.WrappedElement>(): Base.WrappedElement;
    /**
     * Returns the mean average of the floating-point column’s elements.
     */
    mean<Base, Base.WrappedElement>(): Base.WrappedElement;
    /**
     * Returns the standard deviation of the floating-point column’s elements.
     * @paramLabel deltaDegreesOfFreedom
     */
    standardDeviation<Base, Base.WrappedElement>(deltaDegreesOfFreedom: Swift.Int): Base.WrappedElement;
    /**
     * A mirror that reflects the filled column.
     */
    description: Swift.String
    /**
     * A text representation of the filled column suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Generates a string description of the filled column.
     * @paramLabel options
     */
    description<Base>(options: TabularData.FormattingOptions): Swift.String;
    /**
     * Generates a numeric summary of the floating-point column’s elements.
     */
    numericSummary<Base, Base.WrappedElement>(): TabularData.NumericSummary<Base.WrappedElement>;
    /**
     * Generates a numeric summary of the floating-point column’s elements.
     */
    numericSummary<Base, Base.WrappedElement>(): TabularData.NumericSummary<Swift.Double>;
}