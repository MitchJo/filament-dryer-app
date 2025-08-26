import Header from "../components/Header";
import Modal from "../components/Modal";

import useRedux from '../store';
import sagaStore from '../store/saga';
import { 
    readLogs, bleConnect, bleDisconnect, bleStartScan, bleStopScan, listenToBleEvents
 } from "../actions";
import { onMount } from "solid-js";
import LogsContainer from "../components/LogsContainer";
import {  } from "../actions";
import BLEDeviceConnectionForm from "../components/BLEDeviceConnectionForm";
import { BLE_ADAPTER_STATE } from "../constants";

const App = (props: any) => {

    const [
        { logs, ble, bleDevices },
        { 
            onReadLogs, 
            onListenToBleEvents, onBLEStartScan,onBLEStopScan, onBLEConnect, onBLEDisconnect
        }
    ] = useRedux(sagaStore, {
        onReadLogs: readLogs,
        onListenToBleEvents: listenToBleEvents,
        onBLEStartScan: bleStartScan,
        onBLEStopScan: bleStopScan,
        onBLEConnect: bleConnect,
        onBLEDisconnect: bleDisconnect,
    });

    let logModal: any;
    let bleModal: any;

    const handleLogClose = () => {
        setTimeout(() => {
            logModal?.close('cancelled')
        }, 10);
    }


    const handleBleFormClose = () => {
        setTimeout(() => {
            bleModal?.close('cancelled')
        }, 10);
    }

    const onLogs = () => {
        if (!logModal) return;
        const isOpen = logModal?.getAttribute('open');
        
        if (isOpen) {
            handleLogClose();
        } else {
            logModal?.showModal();
            onReadLogs();
        }

    }

    const showBleForm = () => {
        if (!bleModal) return;
        
        if(ble.adapterState !== BLE_ADAPTER_STATE.ON) return;

        const isOpen = bleModal?.getAttribute('open');
        if (isOpen) {
            handleBleFormClose();
        } else {
            bleModal?.showModal();
        }
    }

    const handleBleConnect = (id: string) => {
        handleBleFormClose();
        if(ble.adapterState !== BLE_ADAPTER_STATE.ON) return;
        onBLEConnect(id);
    }

    onMount(() => {
        onListenToBleEvents();
    })

    return <>
        <Header 
            title="Filament Dryer" 
            onLogs={onLogs} 

            bleStatus={ble.connection}
            onShowBleForm={showBleForm}
            onBleDisconnect={()=> onBLEDisconnect() }
            />
        

        <Modal ref={logModal}>
            <LogsContainer logs={logs?.value || ''} onClose={() => logModal?.close('cancelled')} onRefresh={() => onReadLogs() }/>
        </Modal>

        <Modal ref={bleModal}>
            <BLEDeviceConnectionForm deviceLists={bleDevices?.devices} 
                onConnect={handleBleConnect} 
                onStartScan={onBLEStartScan} 
                onStopScan={onBLEStopScan} 
                scanStatus={ble.scan}
                adapterState={ble.adapterState}
                onClose={handleBleFormClose}
            />
        </Modal>

        {props.children}
    </>
};

export default App;