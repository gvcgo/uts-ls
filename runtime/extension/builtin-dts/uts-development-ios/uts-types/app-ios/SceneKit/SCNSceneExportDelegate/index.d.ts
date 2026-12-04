import * as SceneKit from 'SceneKit';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * Methods you can implement to participate in the process of exporting a scene to a file.
 */
export interface SCNSceneExportDelegate<SCNSceneExportDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate to export an image attached to a scene.
     * @paramLabel _
     * @paramLabel withSceneDocumentURL
     * @paramLabel originalImageURL
     */
    write<SCNSceneExportDelegate>(param1: UIKit.UIImage, withSceneDocumentURL: Foundation.URL, originalImageURL: Foundation.URL): Foundation.URL;
}