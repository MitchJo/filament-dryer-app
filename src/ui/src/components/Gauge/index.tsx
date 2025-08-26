import { Component, createEffect, createSignal, For, on, Show } from "solid-js";

import './style.css';

interface IGauge {
    maxValue: number;
    value: number;
    unit: string;
    title: string;
}
const Gauge: Component<IGauge> = (props: IGauge) => {

    const [handRotationDeg, setHandRotationDeg] = createSignal<string>('0deg');

    const getPoint = (angle: number, radius: number) => {
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);
        return { x, y };
    }

    const getTicksNLabels = (maxValue: number): Array<any> => {
        const radius = 45;
        const labelRadius = 37;
        let linesNLabels: any[] = [];

        for (let i = 0; i <= maxValue; i += 20) {


            const angle = (i / maxValue) * Math.PI + Math.PI; // Correct range for SVG viewBox
            const startPoint = getPoint(angle, radius);
            const endPoint = getPoint(angle, radius - 3); // getPoint(angle, i % 20 === 0 ? radius - 5 : radius - 3);
            const labelPoint = getPoint(angle, labelRadius);

            linesNLabels = [...linesNLabels, <line
                x1={startPoint.x} y1={startPoint.y}
                x2={endPoint.x} y2={endPoint.y}
                stroke={i % 20 === 0 ? '#4CAF50' : '#888'}
                stroke-width={0.5}
            ></line>]

            if (i % 20 == 0) {
                linesNLabels = [linesNLabels, <text
                    x={labelPoint.x}
                    y={labelPoint.y}
                    dominant-baseline="middle"
                    text-anchor="middle"
                    class="labels"
                >
                    {i}
                </text>]
            }
        }

        return linesNLabels;
    }

    const updateGauge = (value: number, maxValue: number) => {
        const rotation = (value / maxValue) * 180 - 90;
        setHandRotationDeg(`${rotation}deg`)
    }

    createEffect(on(
        () => props.value,
        () => updateGauge(props.value, props.maxValue)
    ))

    return <div class="gauge-container">
        <label class="guage-name">{props.title}</label>
        <svg class="guage" viewBox="0 0 100 50">
            <path id="gaugeArc" d="M 5 50 A 45 45 0 0 1 95 50" stroke="#333" stroke-width="5" fill="none" class="gauge-arc" />

            <g>
                <text 
                    x={50}
                    y={38}
                    dominant-baseline="middle"
                    text-anchor="middle"
                    class="labels lg">{props.value}{props.unit}</text>
            </g>
            
            <g id="ticks-and-labels">

                <For each={getTicksNLabels(props.maxValue)}>{(item, index) => (
                    item
                )}</For>

            </g>

            <g id="hand-pivot-group" class="gauge-hand" style={{
                'transform': `rotate(${handRotationDeg()})`
            }}>
                <path id="hand" d="M 49.5 50 L 50.5 50 L 50 10 Z" fill="#e74c3c" />
                <circle cx="50" cy="50" r="3.5" fill="#4CAF50" stroke="#fff" stroke-width="1.5" />
            </g>


        </svg>
    </div>
}

export default Gauge;