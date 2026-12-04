import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A layout object that lets you combine items in highly adaptive and flexible visual arrangements.
 */
export class UICollectionViewCompositionalLayout extends UIKit.UICollectionViewLayout{
    /**
     * Creates a compositional layout object with a section provider and an additional configuration.
     * @paramLabel section
     */
    constructor(section: UIKit.NSCollectionLayoutSection);
    /**
     * Creates a compositional layout object with a section provider and an additional configuration.
     * @paramLabel section
     * @paramLabel configuration
     */
    constructor(section: UIKit.NSCollectionLayoutSection, configuration: UIKit.UICollectionViewCompositionalLayoutConfiguration);
    /**
     * Creates a compositional layout object with a section provider and an additional configuration.
     * @paramLabel sectionProvider
     */
    constructor(sectionProvider: (param0: [Swift.Int, UIKit.NSCollectionLayoutEnvironment])=> UIKit.NSCollectionLayoutSection);
    /**
     * Creates a compositional layout object with a section provider and an additional configuration.
     * @paramLabel sectionProvider
     * @paramLabel configuration
     */
    constructor(sectionProvider: (param0: [Swift.Int, UIKit.NSCollectionLayoutEnvironment])=> UIKit.NSCollectionLayoutSection, configuration: UIKit.UICollectionViewCompositionalLayoutConfiguration);
    /**
     * The layout’s configuration, such as its scroll direction and section spacing.
     */
    configuration: UIKit.UICollectionViewCompositionalLayoutConfiguration
    /**
     * Creates a compositional layout object with a section provider and an additional configuration.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a compositional layout that contains only list sections of the specified configuration.
     * @paramLabel using
     */
    static list(using: UIKit.UICollectionLayoutListConfiguration): UIKit.UICollectionViewCompositionalLayout;
}