5chunk-ZXN67JHZ.js?v=66f0b5bf:16691 Uncaught TypeError: Cannot read properties of undefined (reading 'createIcon')
    at NewClass._initIcon (chunk-XELO2PJT.js?v=66f0b5bf:5081:36)
    at NewClass.onAdd (chunk-XELO2PJT.js?v=66f0b5bf:5011:16)
    at NewClass._layerAdd (chunk-XELO2PJT.js?v=66f0b5bf:4454:16)
    at NewClass.whenReady (chunk-XELO2PJT.js?v=66f0b5bf:2981:22)
    at NewClass.addLayer (chunk-XELO2PJT.js?v=66f0b5bf:4475:16)
    at addLayer (react-leaflet.js?v=7f12f5f4:239:15)
    at commitHookEffectListMount (chunk-ZXN67JHZ.js?v=66f0b5bf:16936:34)
    at commitPassiveMountOnFiber (chunk-ZXN67JHZ.js?v=66f0b5bf:18184:19)
    at commitPassiveMountEffects_complete (chunk-ZXN67JHZ.js?v=66f0b5bf:18157:17)
    at commitPassiveMountEffects_begin (chunk-ZXN67JHZ.js?v=66f0b5bf:18147:15)
_initIcon @ chunk-XELO2PJT.js?v=66f0b5bf:5081
onAdd @ chunk-XELO2PJT.js?v=66f0b5bf:5011
_layerAdd @ chunk-XELO2PJT.js?v=66f0b5bf:4454
whenReady @ chunk-XELO2PJT.js?v=66f0b5bf:2981
addLayer @ chunk-XELO2PJT.js?v=66f0b5bf:4475
addLayer @ react-leaflet.js?v=7f12f5f4:239
commitHookEffectListMount @ chunk-ZXN67JHZ.js?v=66f0b5bf:16936
commitPassiveMountOnFiber @ chunk-ZXN67JHZ.js?v=66f0b5bf:18184
commitPassiveMountEffects_complete @ chunk-ZXN67JHZ.js?v=66f0b5bf:18157
commitPassiveMountEffects_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:18147
commitPassiveMountEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:18137
flushPassiveEffectsImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19518
flushPassiveEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:19475
commitRootImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19444
commitRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:19305
performSyncWorkOnRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:18923
flushSyncCallbacks @ chunk-ZXN67JHZ.js?v=66f0b5bf:9135
(anonymous) @ chunk-ZXN67JHZ.js?v=66f0b5bf:18655Understand this error
5hook.js:608 The above error occurred in the <ForwardRef(ContainerComponent)> component:

    at ContainerComponent (http://localhost:3000/node_modules/.vite/deps/react-leaflet.js?v=7f12f5f4:76:35)
    at div
    at MapContainerComponent (http://localhost:3000/node_modules/.vite/deps/react-leaflet.js?v=7f12f5f4:547:34)
    at div
    at MapComponent (http://localhost:3000/src/components/MapComponent.jsx:61:3)
    at div
    at div
    at div
    at CitiesPage (http://localhost:3000/src/pages/CitiesPage.jsx:24:20)
    at RenderedRoute (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:4103:5)
    at Routes (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:4574:5)
    at main
    at div
    at Router (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:4517:15)
    at BrowserRouter (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:5266:5)
    at App
    at Provider (http://localhost:3000/node_modules/.vite/deps/react-redux.js?v=35bc90f7:1393:3)
    at QueryClientProvider (http://localhost:3000/node_modules/.vite/deps/@tanstack_react-query.js?v=ff5ce8dd:2765:3)

Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://reactjs.org/link/error-boundaries to learn more about error boundaries.
overrideMethod @ hook.js:608
logCapturedError @ chunk-ZXN67JHZ.js?v=66f0b5bf:14052
update.callback @ chunk-ZXN67JHZ.js?v=66f0b5bf:14072
callCallback @ chunk-ZXN67JHZ.js?v=66f0b5bf:11268
commitUpdateQueue @ chunk-ZXN67JHZ.js?v=66f0b5bf:11285
commitLayoutEffectOnFiber @ chunk-ZXN67JHZ.js?v=66f0b5bf:17115
commitLayoutMountEffects_complete @ chunk-ZXN67JHZ.js?v=66f0b5bf:18008
commitLayoutEffects_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:17997
commitLayoutEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:17948
commitRootImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19381
commitRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:19305
performSyncWorkOnRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:18923
flushSyncCallbacks @ chunk-ZXN67JHZ.js?v=66f0b5bf:9135
(anonymous) @ chunk-ZXN67JHZ.js?v=66f0b5bf:18655Understand this error
chunk-ZXN67JHZ.js?v=66f0b5bf:9145 Uncaught TypeError: Cannot read properties of undefined (reading 'createIcon')
    at NewClass._initIcon (chunk-XELO2PJT.js?v=66f0b5bf:5081:36)
    at NewClass.onAdd (chunk-XELO2PJT.js?v=66f0b5bf:5011:16)
    at NewClass._layerAdd (chunk-XELO2PJT.js?v=66f0b5bf:4454:16)
    at NewClass.whenReady (chunk-XELO2PJT.js?v=66f0b5bf:2981:22)
    at NewClass.addLayer (chunk-XELO2PJT.js?v=66f0b5bf:4475:16)
    at addLayer (react-leaflet.js?v=7f12f5f4:239:15)
    at commitHookEffectListMount (chunk-ZXN67JHZ.js?v=66f0b5bf:16936:34)
    at commitPassiveMountOnFiber (chunk-ZXN67JHZ.js?v=66f0b5bf:18184:19)
    at commitPassiveMountEffects_complete (chunk-ZXN67JHZ.js?v=66f0b5bf:18157:17)
    at commitPassiveMountEffects_begin (chunk-ZXN67JHZ.js?v=66f0b5bf:18147:15)
_initIcon @ chunk-XELO2PJT.js?v=66f0b5bf:5081
onAdd @ chunk-XELO2PJT.js?v=66f0b5bf:5011
_layerAdd @ chunk-XELO2PJT.js?v=66f0b5bf:4454
whenReady @ chunk-XELO2PJT.js?v=66f0b5bf:2981
addLayer @ chunk-XELO2PJT.js?v=66f0b5bf:4475
addLayer @ react-leaflet.js?v=7f12f5f4:239
commitHookEffectListMount @ chunk-ZXN67JHZ.js?v=66f0b5bf:16936
commitPassiveMountOnFiber @ chunk-ZXN67JHZ.js?v=66f0b5bf:18184
commitPassiveMountEffects_complete @ chunk-ZXN67JHZ.js?v=66f0b5bf:18157
commitPassiveMountEffects_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:18147
commitPassiveMountEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:18137
flushPassiveEffectsImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19518
flushPassiveEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:19475
commitRootImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19444
commitRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:19305
performSyncWorkOnRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:18923
flushSyncCallbacks @ chunk-ZXN67JHZ.js?v=66f0b5bf:9135
(anonymous) @ chunk-ZXN67JHZ.js?v=66f0b5bf:18655Understand this error
chunk-ZXN67JHZ.js?v=66f0b5bf:16691 Uncaught TypeError: Cannot read properties of undefined (reading '_leaflet_events')
    at removeOne (chunk-XELO2PJT.js?v=66f0b5bf:1762:26)
    at off (chunk-XELO2PJT.js?v=66f0b5bf:1708:15)
    at NewClass._removeIcon (chunk-XELO2PJT.js?v=66f0b5bf:5138:13)
    at NewClass.onRemove (chunk-XELO2PJT.js?v=66f0b5bf:5023:16)
    at NewClass.removeLayer (chunk-XELO2PJT.js?v=66f0b5bf:4486:19)
    at NewClass.removeFrom (chunk-XELO2PJT.js?v=66f0b5bf:4418:17)
    at NewClass.remove (chunk-XELO2PJT.js?v=66f0b5bf:4408:23)
    at NewClass.remove (chunk-XELO2PJT.js?v=66f0b5bf:2498:29)
    at react-leaflet.js?v=7f12f5f4:573:46
    at safelyCallDestroy (chunk-ZXN67JHZ.js?v=66f0b5bf:16769:13)
removeOne @ chunk-XELO2PJT.js?v=66f0b5bf:1762
off @ chunk-XELO2PJT.js?v=66f0b5bf:1708
_removeIcon @ chunk-XELO2PJT.js?v=66f0b5bf:5138
onRemove @ chunk-XELO2PJT.js?v=66f0b5bf:5023
removeLayer @ chunk-XELO2PJT.js?v=66f0b5bf:4486
removeFrom @ chunk-XELO2PJT.js?v=66f0b5bf:4418
remove @ chunk-XELO2PJT.js?v=66f0b5bf:4408
remove @ chunk-XELO2PJT.js?v=66f0b5bf:2498
(anonymous) @ react-leaflet.js?v=7f12f5f4:573
safelyCallDestroy @ chunk-ZXN67JHZ.js?v=66f0b5bf:16769
commitHookEffectListUnmount @ chunk-ZXN67JHZ.js?v=66f0b5bf:16896
commitPassiveUnmountInsideDeletedTreeOnFiber @ chunk-ZXN67JHZ.js?v=66f0b5bf:18311
commitPassiveUnmountEffectsInsideOfDeletedTree_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:18273
commitPassiveUnmountEffects_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:18209
commitPassiveUnmountEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:18197
flushPassiveEffectsImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19517
flushPassiveEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:19475
(anonymous) @ chunk-ZXN67JHZ.js?v=66f0b5bf:19356
workLoop @ chunk-ZXN67JHZ.js?v=66f0b5bf:197
flushWork @ chunk-ZXN67JHZ.js?v=66f0b5bf:176
performWorkUntilDeadline @ chunk-ZXN67JHZ.js?v=66f0b5bf:384Understand this error
5chunk-ZXN67JHZ.js?v=66f0b5bf:16691 Uncaught TypeError: Cannot read properties of undefined (reading '_leaflet_events')
    at removeOne (chunk-XELO2PJT.js?v=66f0b5bf:1762:26)
    at off (chunk-XELO2PJT.js?v=66f0b5bf:1708:15)
    at NewClass._removeIcon (chunk-XELO2PJT.js?v=66f0b5bf:5138:13)
    at NewClass.onRemove (chunk-XELO2PJT.js?v=66f0b5bf:5023:16)
    at NewClass.removeLayer (chunk-XELO2PJT.js?v=66f0b5bf:4486:19)
    at removeLayer (react-leaflet.js?v=7f12f5f4:243:19)
    at safelyCallDestroy (chunk-ZXN67JHZ.js?v=66f0b5bf:16769:13)
    at commitHookEffectListUnmount (chunk-ZXN67JHZ.js?v=66f0b5bf:16896:19)
    at commitPassiveUnmountInsideDeletedTreeOnFiber (chunk-ZXN67JHZ.js?v=66f0b5bf:18311:17)
    at commitPassiveUnmountEffectsInsideOfDeletedTree_begin (chunk-ZXN67JHZ.js?v=66f0b5bf:18273:13)
removeOne @ chunk-XELO2PJT.js?v=66f0b5bf:1762
off @ chunk-XELO2PJT.js?v=66f0b5bf:1708
_removeIcon @ chunk-XELO2PJT.js?v=66f0b5bf:5138
onRemove @ chunk-XELO2PJT.js?v=66f0b5bf:5023
removeLayer @ chunk-XELO2PJT.js?v=66f0b5bf:4486
removeLayer @ react-leaflet.js?v=7f12f5f4:243
safelyCallDestroy @ chunk-ZXN67JHZ.js?v=66f0b5bf:16769
commitHookEffectListUnmount @ chunk-ZXN67JHZ.js?v=66f0b5bf:16896
commitPassiveUnmountInsideDeletedTreeOnFiber @ chunk-ZXN67JHZ.js?v=66f0b5bf:18311
commitPassiveUnmountEffectsInsideOfDeletedTree_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:18273
commitPassiveUnmountEffects_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:18209
commitPassiveUnmountEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:18197
flushPassiveEffectsImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19517
flushPassiveEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:19475
(anonymous) @ chunk-ZXN67JHZ.js?v=66f0b5bf:19356
workLoop @ chunk-ZXN67JHZ.js?v=66f0b5bf:197
flushWork @ chunk-ZXN67JHZ.js?v=66f0b5bf:176
performWorkUntilDeadline @ chunk-ZXN67JHZ.js?v=66f0b5bf:384Understand this error
hook.js:608 The above error occurred in the <ForwardRef(MapContainerComponent)> component:

    at MapContainerComponent (http://localhost:3000/node_modules/.vite/deps/react-leaflet.js?v=7f12f5f4:547:34)
    at div
    at MapComponent (http://localhost:3000/src/components/MapComponent.jsx:61:3)
    at div
    at div
    at div
    at CitiesPage (http://localhost:3000/src/pages/CitiesPage.jsx:24:20)
    at RenderedRoute (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:4103:5)
    at Routes (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:4574:5)
    at main
    at div
    at Router (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:4517:15)
    at BrowserRouter (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:5266:5)
    at App
    at Provider (http://localhost:3000/node_modules/.vite/deps/react-redux.js?v=35bc90f7:1393:3)
    at QueryClientProvider (http://localhost:3000/node_modules/.vite/deps/@tanstack_react-query.js?v=ff5ce8dd:2765:3)

Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://reactjs.org/link/error-boundaries to learn more about error boundaries.
overrideMethod @ hook.js:608
logCapturedError @ chunk-ZXN67JHZ.js?v=66f0b5bf:14052
update.callback @ chunk-ZXN67JHZ.js?v=66f0b5bf:14072
callCallback @ chunk-ZXN67JHZ.js?v=66f0b5bf:11268
commitUpdateQueue @ chunk-ZXN67JHZ.js?v=66f0b5bf:11285
commitLayoutEffectOnFiber @ chunk-ZXN67JHZ.js?v=66f0b5bf:17115
commitLayoutMountEffects_complete @ chunk-ZXN67JHZ.js?v=66f0b5bf:18008
commitLayoutEffects_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:17997
commitLayoutEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:17948
commitRootImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19381
commitRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:19305
performSyncWorkOnRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:18923
flushSyncCallbacks @ chunk-ZXN67JHZ.js?v=66f0b5bf:9135
flushPassiveEffectsImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19534
flushPassiveEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:19475
(anonymous) @ chunk-ZXN67JHZ.js?v=66f0b5bf:19356
workLoop @ chunk-ZXN67JHZ.js?v=66f0b5bf:197
flushWork @ chunk-ZXN67JHZ.js?v=66f0b5bf:176
performWorkUntilDeadline @ chunk-ZXN67JHZ.js?v=66f0b5bf:384Understand this error
5hook.js:608 The above error occurred in the <ForwardRef(ContainerComponent)> component:

    at ContainerComponent (http://localhost:3000/node_modules/.vite/deps/react-leaflet.js?v=7f12f5f4:76:35)
    at div
    at MapContainerComponent (http://localhost:3000/node_modules/.vite/deps/react-leaflet.js?v=7f12f5f4:547:34)
    at div
    at MapComponent (http://localhost:3000/src/components/MapComponent.jsx:61:3)
    at div
    at div
    at div
    at CitiesPage (http://localhost:3000/src/pages/CitiesPage.jsx:24:20)
    at RenderedRoute (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:4103:5)
    at Routes (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:4574:5)
    at main
    at div
    at Router (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:4517:15)
    at BrowserRouter (http://localhost:3000/node_modules/.vite/deps/react-router-dom.js?v=449114ee:5266:5)
    at App
    at Provider (http://localhost:3000/node_modules/.vite/deps/react-redux.js?v=35bc90f7:1393:3)
    at QueryClientProvider (http://localhost:3000/node_modules/.vite/deps/@tanstack_react-query.js?v=ff5ce8dd:2765:3)

Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://reactjs.org/link/error-boundaries to learn more about error boundaries.
overrideMethod @ hook.js:608
logCapturedError @ chunk-ZXN67JHZ.js?v=66f0b5bf:14052
update.callback @ chunk-ZXN67JHZ.js?v=66f0b5bf:14072
callCallback @ chunk-ZXN67JHZ.js?v=66f0b5bf:11268
commitUpdateQueue @ chunk-ZXN67JHZ.js?v=66f0b5bf:11285
commitLayoutEffectOnFiber @ chunk-ZXN67JHZ.js?v=66f0b5bf:17115
commitLayoutMountEffects_complete @ chunk-ZXN67JHZ.js?v=66f0b5bf:18008
commitLayoutEffects_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:17997
commitLayoutEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:17948
commitRootImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19381
commitRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:19305
performSyncWorkOnRoot @ chunk-ZXN67JHZ.js?v=66f0b5bf:18923
flushSyncCallbacks @ chunk-ZXN67JHZ.js?v=66f0b5bf:9135
flushPassiveEffectsImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19534
flushPassiveEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:19475
(anonymous) @ chunk-ZXN67JHZ.js?v=66f0b5bf:19356
workLoop @ chunk-ZXN67JHZ.js?v=66f0b5bf:197
flushWork @ chunk-ZXN67JHZ.js?v=66f0b5bf:176
performWorkUntilDeadline @ chunk-ZXN67JHZ.js?v=66f0b5bf:384Understand this error
chunk-ZXN67JHZ.js?v=66f0b5bf:9145 Uncaught TypeError: Cannot read properties of undefined (reading '_leaflet_events')
    at removeOne (chunk-XELO2PJT.js?v=66f0b5bf:1762:26)
    at off (chunk-XELO2PJT.js?v=66f0b5bf:1708:15)
    at NewClass._removeIcon (chunk-XELO2PJT.js?v=66f0b5bf:5138:13)
    at NewClass.onRemove (chunk-XELO2PJT.js?v=66f0b5bf:5023:16)
    at NewClass.removeLayer (chunk-XELO2PJT.js?v=66f0b5bf:4486:19)
    at NewClass.removeFrom (chunk-XELO2PJT.js?v=66f0b5bf:4418:17)
    at NewClass.remove (chunk-XELO2PJT.js?v=66f0b5bf:4408:23)
    at NewClass.remove (chunk-XELO2PJT.js?v=66f0b5bf:2498:29)
    at react-leaflet.js?v=7f12f5f4:573:46
    at safelyCallDestroy (chunk-ZXN67JHZ.js?v=66f0b5bf:16769:13)
removeOne @ chunk-XELO2PJT.js?v=66f0b5bf:1762
off @ chunk-XELO2PJT.js?v=66f0b5bf:1708
_removeIcon @ chunk-XELO2PJT.js?v=66f0b5bf:5138
onRemove @ chunk-XELO2PJT.js?v=66f0b5bf:5023
removeLayer @ chunk-XELO2PJT.js?v=66f0b5bf:4486
removeFrom @ chunk-XELO2PJT.js?v=66f0b5bf:4418
remove @ chunk-XELO2PJT.js?v=66f0b5bf:4408
remove @ chunk-XELO2PJT.js?v=66f0b5bf:2498
(anonymous) @ react-leaflet.js?v=7f12f5f4:573
safelyCallDestroy @ chunk-ZXN67JHZ.js?v=66f0b5bf:16769
commitHookEffectListUnmount @ chunk-ZXN67JHZ.js?v=66f0b5bf:16896
commitPassiveUnmountInsideDeletedTreeOnFiber @ chunk-ZXN67JHZ.js?v=66f0b5bf:18311
commitPassiveUnmountEffectsInsideOfDeletedTree_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:18273
commitPassiveUnmountEffects_begin @ chunk-ZXN67JHZ.js?v=66f0b5bf:18209
commitPassiveUnmountEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:18197
flushPassiveEffectsImpl @ chunk-ZXN67JHZ.js?v=66f0b5bf:19517
flushPassiveEffects @ chunk-ZXN67JHZ.js?v=66f0b5bf:19475
(anonymous) @ chunk-ZXN67JHZ.js?v=66f0b5bf:19356
workLoop @ chunk-ZXN67JHZ.js?v=66f0b5bf:197
flushWork @ chunk-ZXN67JHZ.js?v=66f0b5bf:176
performWorkUntilDeadline @ chunk-ZXN67JHZ.js?v=66f0b5bf:384Understand this error
favicon.ico:1  GET http://localhost:3000/favicon.ico 404 (Not Found)