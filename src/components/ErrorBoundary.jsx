import { Component } from "react";

export class ErrorBoundary extends Component {
	constructor(props) {
		super(props);
		this.state = { error: null };
	}

	static getDerivedStateFromError(error) {
		return { error };
	}

	render() {
		if (this.state.error) {
			return (
				<div>
					<h2>Что-то пошло не так</h2>
					<p>{this.state.error.message}</p>
					<button onClick={() => this.setState({ error: null })}>
						Попробовать снова
					</button>
				</div>
			);
		}
		return this.props.children;
	}
}
