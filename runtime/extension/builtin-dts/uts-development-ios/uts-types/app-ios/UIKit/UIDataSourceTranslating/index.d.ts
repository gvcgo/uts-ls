import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An advanced interface for managing a data source object.
 */
export interface UIDataSourceTranslating<UIDataSourceTranslating> extends NSObjectProtocol{
    /**
     * Translates a section index in your data source object to the equivalent section index in your presented layout.
     * @paramLabel forDataSourceSectionIndex
     */
    presentationSectionIndex<UIDataSourceTranslating>(forDataSourceSectionIndex: Swift.Int): Swift.Int;
    /**
     * Translates a section index in your presented layout to the equivalent section index in your data source object.
     * @paramLabel forPresentationSectionIndex
     */
    dataSourceSectionIndex<UIDataSourceTranslating>(forPresentationSectionIndex: Swift.Int): Swift.Int;
    /**
     * Translates an index in your data source object to the equivalent index in your presented layout.
     * @paramLabel forDataSourceIndexPath
     */
    presentationIndexPath<UIDataSourceTranslating>(forDataSourceIndexPath: Foundation.IndexPath): Foundation.IndexPath;
    /**
     * Translates an index in your presented layout to the equivalent index in your data source object.
     * @paramLabel forPresentationIndexPath
     */
    dataSourceIndexPath<UIDataSourceTranslating>(forPresentationIndexPath: Foundation.IndexPath): Foundation.IndexPath;
    /**
     * Performs actions on the current object using index paths that are relative to the presentation layer of that object.
     * @paramLabel _
     */
    performUsingPresentationValues<UIDataSourceTranslating>(param1: (param0: void)=> void): void;
}