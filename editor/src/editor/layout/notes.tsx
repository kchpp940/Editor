import { Button } from "@blueprintjs/core";
import { Component, ReactNode } from "react";

import { Editor } from "../main";

export interface IEditorNotesProps {
	editor: Editor;
}

export interface IEditorNotesState {
	notes: string;
}

export class EditorNotes extends Component<IEditorNotesProps, IEditorNotesState> {
	public constructor(props: IEditorNotesProps) {
		super(props);

		const savedNotes = localStorage.getItem("babylonjs-editor-notes") || "";
		this.state = {
			notes: savedNotes,
		};
	}

	public render(): ReactNode {
		return (
			<div className="relative h-full flex flex-col">
				<div className="sticky z-50 top-0 left-0 w-full h-10 bg-primary-foreground">
					<div className="flex gap-2 h-full">
						<Button minimal icon="floppy-disk" text="Save" onClick={() => this._saveNotes()} />
						<Button minimal icon="trash" text="Clear" onClick={() => this._clearNotes()} />
					</div>
				</div>

				<textarea
					value={this.state.notes}
					onChange={(e) => this.setState({ notes: e.target.value })}
					placeholder="Write your notes here..."
					className="flex-1 w-full p-4 bg-transparent resize-none text-foreground focus:outline-none"
				/>
			</div>
		);
	}

	private _saveNotes(): void {
		localStorage.setItem("babylonjs-editor-notes", this.state.notes);
		this.props.editor.layout.console.log("Notes saved!");
	}

	private _clearNotes(): void {
		this.setState({ notes: "" });
		localStorage.removeItem("babylonjs-editor-notes");
		this.props.editor.layout.console.log("Notes cleared!");
	}
}
