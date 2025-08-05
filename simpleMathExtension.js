// Simple Math Extension for TurboWarp
// A basic extension to demonstrate TurboWarp extension capabilities

(() => {
    'use strict';

    // Define the extension
    const extension = {
        name: 'Simple Math',
        description: 'Basic math operations for TurboWarp',
        version: '1.0.0',
        icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDA3QkFGIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0xMiA0QzcuNSA0IDQgNy41IDQgMTJzMy41IDggOCA4IDgtMy41IDgtOCAzLjUtOCA4LTh6bTAgMTRjLTQuNCAwLTgtMy42LTgtOHMzLjYtOCA4LThzOCAzLjYgOCA4LTYuMyA2LjQtNy45IDcuOS04IDgtMy42IDAtOC0zLjYtOC04IDAtNC40IDMuNi04IDgtOHptMS03aDR2NGgtNHYtNHoiLz48L3N2Zz4=',
        blocks: [],
        menus: {},

        // Optional initialization function
        oninit: function() {
            console.log('Simple Math Extension initialized');
        }
    };

    // Add blocks to the extension
    // Addition block
    extension.blocks.push({
        opcode: 'addNumbers',
        blockType: Scratch.BlockType.REPORTER,
        text: 'add [NUM1] and [NUM2]',
        arguments: {
            NUM1: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: '0'
            },
            NUM2: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: '0'
            }
        },
        handler: function(args) {
            return Number(args.NUM1) + Number(args.NUM2);
        }
    });

    // Subtraction block
    extension.blocks.push({
        opcode: 'subtractNumbers',
        blockType: Scratch.BlockType.REPORTER,
        text: 'subtract [NUM2] from [NUM1]',
        arguments: {
            NUM1: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: '0'
            },
            NUM2: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: '0'
            }
        },
        handler: function(args) {
            return Number(args.NUM1) - Number(args.NUM2);
        }
    });

    // Multiplication block
    extension.blocks.push({
        opcode: 'multiplyNumbers',
        blockType: Scratch.BlockType.REPORTER,
        text: 'multiply [NUM1] by [NUM2]',
        arguments: {
            NUM1: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: '0'
            },
            NUM2: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: '0'
            }
        },
        handler: function(args) {
            return Number(args.NUM1) * Number(args.NUM2);
        }
    });

    // Division block
    extension.blocks.push({
        opcode: 'divideNumbers',
        blockType: Scratch.BlockType.REPORTER,
        text: 'divide [NUM1] by [NUM2]',
        arguments: {
            NUM1: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: '0'
            },
            NUM2: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: '1'
            }
        },
        handler: function(args) {
            if (Number(args.NUM2) === 0) {
                return 'Error: Division by zero';
            }
            return Number(args.NUM1) / Number(args.NUM2);
        }
    });

    // Register the extension
    if (window.Scratch && window.Scratch.extensions) {
        window.Scratch.extensions.register(extension);
    } else {
        // For direct loading
        window.simpleMathExtension = extension;
    }
})();