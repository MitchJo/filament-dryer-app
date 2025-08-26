import { Component, createSignal } from "solid-js";
import './style.css';

interface IRangeSlider {
    label: string;
    values: {
        min: number;
        max: number;
    }
    onSelected: (e: { min?: string, max?: string }) => void;
    range: {
        min: number;
        max: number;
    },
    disabled: boolean;
}
const RangeSlider: Component<IRangeSlider> = (props: IRangeSlider) => {
    const minGap = 2;
    const [sliderFill, setSliderFill] = createSignal({
        left: '0%',
        width: '100%'
    })

    const [rangeValues, setRangeValues] = createSignal({
        min: props.range.min || 0,
        max: props.range.max || 100
    })

    let sliderOne: any;
    let sliderTwo: any;

    const updateSlider = () => {
        let val1 = parseInt(sliderOne.value);
        let val2 = parseInt(sliderTwo.value);

        const range = sliderOne.max - sliderOne.min;

        const leftPercentage = ((val1 - sliderOne.min) / range) * 100;
        const widthPercentage = ((val2 - val1) / range) * 100;

        setSliderFill({
            left: `${leftPercentage}%`,
            width: `${widthPercentage}%`
        })

        setRangeValues({
            min: val1,
            max: val2
        })


    };

    const sliderOneInput = (e: any) => {
        const val1 = parseInt(sliderOne.value);
        const val2 = parseInt(sliderTwo.value);
        if (val1 > val2 - minGap) {
            sliderOne.value = val2 - minGap;
        }
        updateSlider();
    }

    const sliderTwoInput = (e: any) => {
        const val1 = parseInt(sliderOne.value);
        const val2 = parseInt(sliderTwo.value);

        if (val2 < val1 + minGap) {
            sliderTwo.value = val1 + minGap;
        }
        updateSlider();
    }

    const handleOnChange = (e: any) => {
        const { target: { name, value } } = e;
        const payload = name === 'max' ? { max: value } : { min: value }
        props.onSelected(payload)
    }

    return <div class="range-slider-container">
        <label>{props.label}</label>
        <div class="slider-container" classList={{
            'disabled': props.disabled
        }}>
            <div class="slider-track">
                <div id="slider-fill" class="slider-fill" style={sliderFill()}></div>
            </div>
            <input type="range" name="min" ref={sliderOne} min={props.range.min} max={props.range.max} value={props.values.min} onInput={sliderOneInput} onChange={handleOnChange} disabled={props.disabled}/>
            <input type="range" name="max" ref={sliderTwo} min={props.range.min} max={props.range.max} value={props.values.max} onInput={sliderTwoInput} onChange={handleOnChange} disabled={props.disabled}/>
        </div>

        <div class="range-values w-full flex justify-between text-gray-600 font-medium">
            <span><span>{rangeValues().min}</span></span>
            <span><span>{rangeValues().max}</span></span>
        </div>
    </div>
}

export default RangeSlider;