import { Component, Show } from "solid-js"
import { BLE_CONNECTION_STATUS } from "../../constants";

import './style.css'
import { A } from "@solidjs/router";

interface IHeader {
    onLogs?: () => void;
    onShowBleForm: () => void;

    title: string;

    bleStatus: BLE_CONNECTION_STATUS;

    onBleDisconnect: () => void;
}

const Header: Component<IHeader> = (props: IHeader) => {
    return <header>
        <nav>
            <div class="nav-buttons">
                <A href="/" title="HOME"><span class="icon home" /></A>
                <h1>{props.title}</h1>
            </div>
            <div class="nav-buttons">

                <Show when={props.bleStatus === BLE_CONNECTION_STATUS.DISCONNECTED}>
                    <button class="success" onClick={() => props.onShowBleForm()} disabled={ props.bleStatus === BLE_CONNECTION_STATUS.CONNECTING } >Connect BLE</button>
                </Show>

                <Show when={props.bleStatus === BLE_CONNECTION_STATUS.CONNECTED}>
                    <button class="danger" onClick={() => props.onBleDisconnect()} >Disconnect</button>
                </Show>

                <Show when={props.bleStatus === BLE_CONNECTION_STATUS.CONNECTING}>
                    <button class="icon sm loading-icon" />
                </Show>

                <button onClick={props?.onLogs} class="default">Logs</button>
            </div>
        </nav>
    </header>
}

export default Header;