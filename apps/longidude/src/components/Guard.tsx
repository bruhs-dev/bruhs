import { Component, type ReactNode } from "react";

/** Takes away what's in it if it breaks, and leaves the rest of the game alone. React writes the error down itself. */
export default class Guard extends Component<{ onBreak: () => void; children: ReactNode }, { broken: boolean }> {
	override state = { broken: false };

	static getDerivedStateFromError() {
		return { broken: true };
	}

	override componentDidCatch() {
		this.props.onBreak();
	}

	override render() {
		return this.state.broken ? null : this.props.children;
	}
}
