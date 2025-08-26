import { Component, Show } from "solid-js";
import './style.css'

interface IHeatElement {
    value: number;
}

const HeatElement: Component<IHeatElement> = (props: IHeatElement) => {

    return <div class="heatelement-container">
        <svg viewBox="0 0 100 100">
            <defs>
                <filter id="glow">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            <g >
                <path class="squiggle" d="M 30 20 C 10 35, 50 65, 30 80" fill="transparent" stroke="#cccccc" stroke-width="5" />

                <path class="squiggle" d="M 50 20 C 30 35, 70 65, 50 80" fill="transparent" stroke="#cccccc" stroke-width="5" />

                <path class="squiggle" d="M 70 20 C 50 35, 90 65, 70 80" fill="transparent" stroke="#cccccc" stroke-width="5" />
            </g>

            <Show when={props.value === 1}>
                <g>
                    <path class="squiggle" d="M 30 20 C 10 35, 50 65, 30 80" fill="transparent" stroke="red" stroke-width="5">
                        <animate
                            attributeName="stroke"
                            values="#cccccc;#ff4500;#ff8c00;#ff4500;#cccccc"
                            dur="3s"
                            repeatCount="indefinite" />
                    </path>

                    <path class="squiggle" d="M 50 20 C 30 35, 70 65, 50 80" fill="transparent" stroke="#cccccc" stroke-width="5">
                        <animate
                            attributeName="stroke"
                            values="#cccccc;#ff4500;#ff8c00;#ff4500;#cccccc"
                            dur="3s"
                            repeatCount="indefinite" />
                    </path>

                    <path class="squiggle" d="M 70 20 C 50 35, 90 65, 70 80" fill="transparent" stroke="#cccccc" stroke-width="5">
                        <animate
                            attributeName="stroke"
                            values="#cccccc;#ff4500;#ff8c00;#ff4500;#cccccc"
                            dur="3s"
                            repeatCount="indefinite" />
                    </path>
                </g>

            </Show>

        </svg>
    </div>
}

export default HeatElement;