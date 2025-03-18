import React, { useState } from "react";

export default function UserInput(props) {

 

  

    return <>
        <section id="user-input">
            <div className="input-group">
                <p>
                   <label>Initial Investment</label>
                    <input type="number" required value={props.input.initialInvestment} onChange={(event) => props.handleInput('initialInvestment', event.target.value ) } />
                </p>
                <p>
                   <label>Annual Investment</label>
                    <input type="number" required value={props.input.annualInvestment} onChange={(event) => props.handleInput('annualInvestment', event.target.value ) }/>
                </p>
            </div>
            <div className="input-group">
                <p>
                   <label>Expected Return</label>
                    <input type="number" required value={props.input.expectedReturn} onChange={(event) => props.handleInput('expectedReturn', event.target.value ) }/>
                </p>
                <p>
                   <label>Duration</label>
                    <input type="number" required value={props.input.duration} onChange={(event) => props.handleInput('duration', event.target.value ) }/>
                </p>
            </div>
    </section>
    </>
}