import Counter from '../components/Counter';

export default function CounterPage() {
    return (
        <main style={{padding: '20px'}}>
            <h1>Counters</h1>
            <Counter amount={1} color="lightblue" />
            <Counter amount={2} color="lightgreen" />
        </main>
    );
}