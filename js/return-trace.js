// This worked example stays outside the unit assessment and progress model.
const ReturnTrace = {
    moduleId: 'phase4-memory-rag',
    unitId: 'find-the-first-failure',

    scenarios: {
        delivery: {
            source: 'D2 · Delivery desk', passage: 'The delivery desk opens at nine.',
            relation: 'No return rule', stage: 'Investigate retrieval first.',
            reason: 'The search sent opening hours, not the return policy. Test whether P1 reaches the model for this question. Until then, the answer should say the window is unknown.'
        },
        policy: {
            source: 'P1 · Returns policy', passage: 'Unopened items may be returned within 14 days.',
            relation: '14 contradicts 30', stage: 'Investigate answer generation first.',
            reason: 'The search sent the right rule. Keep P1 fixed and test whether the written answer preserves its 14-day limit. Citing P1 would not make 30 days correct.'
        }
    },

    transferFeedback: {
        retrieval: 'Not this time. The weekday and weekend times both reached the writer. A new search would not explain why it used the weekday time for Sunday.',
        generation: 'Yes. Both times reached the writer, but it applied the weekday rule to Sunday. With the same passage, test that Sunday produces 6 pm.',
        unknown: 'There is enough evidence here. Sunday is a weekend day, and the passage gives its closing time. Compare that rule with the answer.'
    },

    render() {
        return `<section class="return-trace" aria-labelledby="returnTraceTitle">
            <header class="return-request">
                <h2 id="returnTraceTitle">Can I return an unopened item after 20 days?</h2>
                <p>A MapleDesk customer asks. The store policy says <strong>14 days</strong>. The assistant gives the same wrong answer twice.</p>
            </header>
            <div class="return-workbench">
                <fieldset class="return-switch">
                    <legend>Switch the passage sent to the model</legend>
                    <label><input type="radio" name="returnSource" value="delivery" checked> Delivery desk</label>
                    <label><input type="radio" name="returnSource" value="policy"> Returns policy</label>
                </fieldset>
                <div class="return-chain">
                    <div class="return-evidence"><h3>Selected passage</h3><span data-trace-source></span><blockquote data-trace-passage></blockquote></div>
                    <div class="return-link"><span aria-hidden="true"></span><b data-trace-relation></b></div>
                    <div class="return-claim"><h3>Wrong answer</h3><blockquote>“Yes. You have <strong>30 days</strong>.”</blockquote></div>
                </div>
                <div class="return-verdict" role="status" aria-atomic="true"><h3 data-trace-stage></h3><p data-trace-reason></p></div>
            </div>
        </section>
        <section class="trace-transfer" aria-labelledby="transferTitle">
            <h2 id="transferTitle">Your turn: the last ferry</h2>
            <p>A rider asks when the Sunday ferry stops. The model receives the timetable: <q>Last ferry: weekdays 9 pm; weekends 6 pm.</q> It answers <q>9 pm.</q></p>
            <fieldset class="unit-question"><legend>Where would you investigate first?</legend>
                <label class="unit-choice"><input type="radio" name="ferryDiagnosis" value="retrieval"> The search for the timetable</label>
                <label class="unit-choice"><input type="radio" name="ferryDiagnosis" value="generation"> How the answer used the timetable</label>
                <label class="unit-choice"><input type="radio" name="ferryDiagnosis" value="unknown"> Neither stage: there is not enough evidence</label>
            </fieldset>
            <button type="button" class="btn-secondary" data-trace-check>Check my diagnosis</button>
            <p class="trace-feedback" role="status" aria-atomic="true"></p>
            <small>Practice only. This does not save a score or count toward mastery.</small>
        </section>`;
    },

    bind(body) {
        const show = key => {
            const scenario = this.scenarios[key];
            for (const field of ['source', 'passage', 'relation', 'stage', 'reason']) {
                body.querySelector(`[data-trace-${field}]`).textContent = scenario[field];
            }
        };
        const feedback = body.querySelector('.trace-feedback');
        show('delivery');
        body.onchange = event => {
            if (event.target.name === 'returnSource') show(event.target.value);
            if (event.target.name === 'ferryDiagnosis') feedback.textContent = '';
        };
        body.querySelector('[data-trace-check]').addEventListener('click', () => {
            const selected = body.querySelector('[name="ferryDiagnosis"]:checked');
            feedback.textContent = selected ? this.transferFeedback[selected.value] : 'Choose a diagnosis first.';
            if (!selected) body.querySelector('[name="ferryDiagnosis"]').focus();
        });
    }
};
