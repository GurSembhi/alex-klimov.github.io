## 2025-05-15 - [Image Optimization and Unused Assets]
**Learning:** Found that the codebase contains many large PNG images, some of which are used in JSON configuration files but not actually rendered by the components. Converting used images to WebP significantly reduced payload size (up to 90% for some assets).
**Action:** Always verify if an asset is actually used in the JSX before optimizing it, though optimizing "dead" assets that are still referenced in JSONs can still reduce the overall repository size and potential future load.
