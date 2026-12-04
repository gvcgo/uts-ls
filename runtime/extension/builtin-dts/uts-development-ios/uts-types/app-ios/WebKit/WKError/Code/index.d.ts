export namespace WKError{
    export enum Code{
        unknown,
        webContentProcessTerminated,
        webViewInvalidated,
        javaScriptExceptionOccurred,
        javaScriptResultTypeIsUnsupported,
        contentRuleListStoreCompileFailed,
        contentRuleListStoreLookUpFailed,
        contentRuleListStoreRemoveFailed,
        contentRuleListStoreVersionMismatch,
        attributedStringContentFailedToLoad,
        attributedStringContentLoadTimedOut,
        javaScriptInvalidFrameTarget,
        navigationAppBoundDomain,
        javaScriptAppBoundDomain,
        duplicateCredential,
        malformedCredential,
        credentialNotFound,
    }
}