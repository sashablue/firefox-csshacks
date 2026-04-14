import { NgModule, Injectable } from '@angular/core'
import { ConfigProvider, HotkeyDescription, HotkeyProvider, HotkeysService } from 'tabby-core'
import { TerminalDecorator, BaseTerminalTabComponent } from 'tabby-terminal'

@Injectable()
export class ScrollOnLConfigProvider extends ConfigProvider {
    defaults = {
        hotkeys: {
            'scroll-terminal-down': ['Ctrl-L'],
        },
    }
}

@Injectable()
export class ScrollOnLHotkeyProvider extends HotkeyProvider {
    async provide (): Promise<HotkeyDescription[]> {
        return [
            {
                id: 'scroll-terminal-down',
                name: 'Scroll terminal down instead of clearing',
            },
        ]
    }
}

@Injectable()
export class ScrollOnLDecorator extends TerminalDecorator {
    constructor (private hotkeys: HotkeysService) {
        super()
    }

    attach (terminal: BaseTerminalTabComponent<any>): void {
        this.subscribeUntilDetached(terminal, this.hotkeys.hotkey$.subscribe(hotkey => {
            if (hotkey === 'scroll-terminal-down' && terminal.hasFocus) {
                this.scrollDown(terminal)
            }
        }))
    }

    private scrollDown (terminal: BaseTerminalTabComponent<any>) {
        if (terminal.frontend?.isAlternateScreenActive()) {
            terminal.sendInput('\x0c')
            return
        }
        const rows = terminal.size?.rows ?? 24
        terminal.frontend?.write('\n'.repeat(rows))
    }
}

@NgModule({
    providers: [
        { provide: ConfigProvider, useClass: ScrollOnLConfigProvider, multi: true },
        { provide: HotkeyProvider, useClass: ScrollOnLHotkeyProvider, multi: true },
        { provide: TerminalDecorator, useClass: ScrollOnLDecorator, multi: true },
    ],
})
export default class ScrollOnLModule { }
