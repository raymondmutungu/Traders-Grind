import { localize } from '@deriv-com/translations';
import { modifyContextMenu } from '../../../utils';

window.Blockly.Blocks.trade_again = {
    init() {
        this.jsonInit(this.definition());

        // Ensure one of this type per statement-stack
        this.setNextStatement(false);
        this.ai_max_trades = 0;
        this.mutationToDom = function () {
            const mutation = document.createElement('mutation');
            if (this.ai_max_trades > 0) {
                mutation.setAttribute('ai_max_trades', String(this.ai_max_trades));
            }
            return mutation;
        };
        this.domToMutation = function (xml) {
            const limit = Number(xml.getAttribute('ai_max_trades'));
            this.ai_max_trades = Number.isFinite(limit) && limit > 0 ? Math.trunc(limit) : 0;
        };
    },
    definition() {
        return {
            message0: localize('Trade again'),
            colour: window.Blockly.Colours.Special1.colour,
            colourSecondary: window.Blockly.Colours.Special1.colourSecondary,
            colourTertiary: window.Blockly.Colours.Special1.colourTertiary,
            previousStatement: null,
            tooltip: localize('These blocks transfer control to the Purchase conditions block.'),
            category: window.Blockly.Categories.After_Purchase,
        };
    },
    meta() {
        return {
            display_name: localize('Trade again'),
            description: localize(
                'This block will transfer the control back to the Purchase conditions block, enabling you to purchase another contract.'
            ),
            key_words: localize('restart'),
        };
    },
    customContextMenu(menu) {
        modifyContextMenu(menu);
    },
    restricted_parents: ['after_purchase'],
};

window.Blockly.JavaScript.javascriptGenerator.forBlock.trade_again = block => {
    const maxTrades = Number(block.ai_max_trades);
    if (Number.isFinite(maxTrades) && maxTrades > 0) {
        return `
            if ((Bot.getTotalRuns() - Bot.getAiStartRuns()) < ${Math.trunc(maxTrades)}) {
                Bot.isTradeAgain(true);
                return true;
            }
            return false;
        `;
    }

    return `
        Bot.isTradeAgain(true);
        return true;
    `;
};
