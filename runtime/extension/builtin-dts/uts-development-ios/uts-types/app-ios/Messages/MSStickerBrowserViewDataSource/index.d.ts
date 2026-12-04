import * as Messages from 'Messages';
import * as Swift from 'Swift';

/**
 * The protocol for dynamically providing stickers to a browser view.
 */
export interface MSStickerBrowserViewDataSource<MSStickerBrowserViewDataSource> extends NSObjectProtocol{
    /**
     * Asks the data source for the number of stickers that the browser will display.
     * @paramLabel in
     */
    numberOfStickers<MSStickerBrowserViewDataSource>(_in: Messages.MSStickerBrowserView): Swift.Int;
    /**
     * Asks the data source for the sticker object that the browser will display at the provided index. 
     * @paramLabel _
     * @paramLabel stickerAt
     */
    stickerBrowserView<MSStickerBrowserViewDataSource>(param1: Messages.MSStickerBrowserView, stickerAt: Swift.Int): Messages.MSSticker;
}