import React, { Component } from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
} from "reactstrap";

export default class CenteredModal extends Component {
  constructor(props) {
    super(props);
    this.state = { isModalOpen: false, title: "", body: "" };
    this.toggleModal = this.toggleModal.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  toggleModal() {
    this.setState((prevState) => ({ isModalOpen: !prevState.isModalOpen }));
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  render() {
    return (
      <div>
        <Button color="primary" onClick={this.toggleModal}>
          Open Modal
        </Button>

        <Modal
          isOpen={this.state.isModalOpen}
          toggle={this.toggleModal}
          className="centered-modal"
          backdrop={true}
        >
          <ModalHeader
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
            // Hide default toggle button by NOT passing toggle prop
          >
            Add a blog
            {/* Custom close button */}
            <button
              onClick={this.toggleModal}
              style={{
                position: "absolute",
                right: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                border: "none",
                background: "transparent",
                fontSize: "1.5rem",
                cursor: "pointer",
                lineHeight: "1",
              }}
              aria-label="Close"
            >
              &times;
            </button>
          </ModalHeader>

          <ModalBody>
            <Form>
              <FormGroup>
                <Label for="title">Title</Label>
                <Input
                  type="text"
                  name="title"
                  id="title"
                  value={this.state.title}
                  onChange={this.handleChange}
                />
              </FormGroup>
              <FormGroup>
                <Label for="body">Body</Label>
                <Input
                  type="textarea"
                  name="body"
                  id="body"
                  value={this.state.body}
                  onChange={this.handleChange}
                />
              </FormGroup>
            </Form>
          </ModalBody>

          <ModalFooter>
            <Button color="primary" onClick={this.toggleModal}>
              Submit
            </Button>
          </ModalFooter>
        </Modal>

        <style>{`
          /* Center the modal vertically and horizontally */
          .centered-modal.modal {
            display: flex !important;
            align-items: center;
            justify-content: center;
            height: 100vh;  /* important for vertical centering */
          }

          /* Remove Bootstrap default margin and size dialog */
          .centered-modal .modal-dialog {
            margin: 0;
            max-width: 500px;
            width: 90%;
          }

          /* Ensure backdrop covers entire viewport */
          .modal-backdrop.show {
            position: fixed !important;
          }
        `}</style>
      </div>
    );
  }
}
