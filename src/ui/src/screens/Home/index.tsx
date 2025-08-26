import { Component, createEffect, createSignal, Match, on, Switch } from "solid-js";

import './style.css';
import useRedux from '../../store';
import sagaStore from '../../store/saga';
import { BLE_CONNECTION_STATUS, BLE_SUBSCRIPTION_STATUS, BLE_WRITABLE_CHARACTERISTIC } from "../../constants";
import { bleSubscribeToCharacteristic, bleUnsubscribeFromCharacteristic, bleWriteCharacteristic } from "../../actions";
import Gauge from "../../components/Gauge";
import HeatElement from "../../components/HeatElement";
import RangeSlider from "../../components/RangeSlider";

const Home: Component = () => {

    const [
        { ble, bleData },
        { onBLEWrite, onBLESubscribe, onBLEUnsubscribe }
    ] = useRedux(sagaStore, {
        onBLEWrite: bleWriteCharacteristic,
        onBLESubscribe: bleSubscribeToCharacteristic,
        onBLEUnsubscribe: bleUnsubscribeFromCharacteristic,
    });

    const [isOn, setIsOn] = createSignal(false);

    const handleSubscribe = () => {
        if (ble.connection !== BLE_CONNECTION_STATUS.CONNECTED) return;

        if (ble.subscriptionStatus === BLE_SUBSCRIPTION_STATUS.NOT_SUBSCRIBED) onBLESubscribe({ ...BLE_WRITABLE_CHARACTERISTIC });
        if (ble.subscriptionStatus === BLE_SUBSCRIPTION_STATUS.SUBSCRIBED) onBLEUnsubscribe({ ...BLE_WRITABLE_CHARACTERISTIC });
    }

    const handleIsOn = () => {
        if (ble.connection !== BLE_CONNECTION_STATUS.CONNECTED) return;
        const writeData = `{"cmd": 234,"data": {"is_on": ${isOn() ? 0 : 1}}}`
        const data = { ...BLE_WRITABLE_CHARACTERISTIC, writeData, isSubscribed: ble.subscriptionStatus === BLE_SUBSCRIPTION_STATUS.SUBSCRIBED }
        onBLEWrite(data)
        setIsOn(prev => !prev);
        return;
    }

    const handleMaxTemp = (value: any) => {
        if (ble.connection !== BLE_CONNECTION_STATUS.CONNECTED) return;
        const writeData = `{"cmd": 234,"data": {"max_temp": ${parseFloat(value)}}}`
        const data = { ...BLE_WRITABLE_CHARACTERISTIC, writeData, isSubscribed: ble.subscriptionStatus === BLE_SUBSCRIPTION_STATUS.SUBSCRIBED }
        onBLEWrite(data)
        return;
    }

    const handleMinTemp = (value: any) => {
        if (ble.connection !== BLE_CONNECTION_STATUS.CONNECTED) return;
        const writeData = `{"cmd": 234,"data": {"min_temp": ${parseFloat(value)}}}`
        const data = { ...BLE_WRITABLE_CHARACTERISTIC, writeData, isSubscribed: ble.subscriptionStatus === BLE_SUBSCRIPTION_STATUS.SUBSCRIBED }
        onBLEWrite(data)
        return;
    }

    const handleTempChange = (e: any) => {
        const { max, min } = e;
        if (max) {
            handleMaxTemp(max);
            return;
        }
        if (min) handleMinTemp(min);
    }

    createEffect(on(
        () => ble.connection,
        () => handleSubscribe()
    ))

    return <div class="home-page">

        <div class="component-group">
            <div class="readings">
                <HeatElement value={bleData.value.relay_state} />
            </div>
            <div class="readings">
                <Gauge maxValue={120} value={bleData.value.temperature} unit={'°C'} title="Temperature" />
                <Gauge maxValue={100} value={bleData.value.humidity} unit={'%'} title="Humidity" />
            </div>
            <div class="readings">
                <button classList={{
                    "primary": !isOn(),
                    "danger": isOn()
                }}
                    onClick={handleIsOn}
                    disabled={ble.connection !== BLE_CONNECTION_STATUS.CONNECTED}
                >
                    {isOn() ? 'Abort Heating' : 'Start Heating'}
                </button>

                <RangeSlider values={{
                    min: 0,
                    max: 100
                }}
                    onSelected={handleTempChange}
                    range={{
                        min: 20,
                        max: 80
                    }}
                    label="Temperature range:"
                    disabled={isOn() || ble.connection !== BLE_CONNECTION_STATUS.CONNECTED}
                />

            </div>
        </div>

    </div>
}

export default Home;