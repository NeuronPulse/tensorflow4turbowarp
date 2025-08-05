# TensorFlow.js for TurboWarp Extension

This extension integrates TensorFlow.js into TurboWarp, allowing users to perform machine learning operations within their Scratch projects.

## Features
- Initialize TensorFlow.js in TurboWarp
- Create tensors from lists of values
- Perform basic tensor operations (addition, multiplication)
- Convert tensors to human-readable strings

## Installation
1. Open TurboWarp (https://turbowarp.org/)
2. Click on the "Extensions" button in the bottom right corner
3. Click on "Custom Extension"
4. Enter the URL of this extension's JavaScript file
5. Click "OK" to load the extension

## Usage
Once installed, the extension adds several blocks to your TurboWarp project:

### Blocks
- `Initialize TensorFlow.js`: Loads the TensorFlow.js library
- `Create tensor from list [VALUES]`: Creates a tensor from a list of values
- `Add tensor [TENSOR1] and tensor [TENSOR2]`: Adds two tensors together
- `Multiply tensor [TENSOR1] and tensor [TENSOR2]`: Multiplies two tensors (matrix multiplication)
- `Convert tensor [TENSOR] to string`: Converts a tensor to a human-readable string

## Example Project
1. Create a new TurboWarp project
2. Add the "TensorFlow.js" extension
3. Use the blocks to create and manipulate tensors
4. Run your project to see the results

## Development
To modify this extension:
1. Clone this repository
2. Make changes to the `tensorflow4turbowarp.js` file
3. Test your changes in TurboWarp using a local server
4. Submit a pull request with your improvements

## Dependencies
- TensorFlow.js (loaded from CDN)

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
