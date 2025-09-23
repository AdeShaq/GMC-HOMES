import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const Comment = ({postId}) => {
    // State form variables
    const [name, setName] = useState("");
    const [comment, setComment] = useState("");

    // State variable for processing
    const [processing, setProcessing] = useState(false);

    // Clear form data
    const clearForm = () => {
        setName("");
        setComment("");
    };

    // handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // create an object to hold the form data
        const formData = {
            post: postId, // <-- set automatically
            name,
            comment,
            datetime: new Date()
        };

        // submit data to the server
        try {
            setProcessing(true);
            const apiUrl = "http://localhost:3090/comments/add-comment";
            const response = await fetch(apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            if (data) {
                setProcessing(false);
                console.log("Comment added successfully", data);
            }
        } catch (error) {
            console.log(error);
            setProcessing(false);
        }


        // submit success, clear the form
        clearForm();
        // show success content
    };

    return (
        <div>
            <h2 className="mt-5">Leave a Comment</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formName">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formComment">
                    <Form.Label>Comment</Form.Label>
                    <Form.Control
                        as="textarea"
                        placeholder="Enter your comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                </Form.Group>
                <Button variant="primary" type="submit" disabled={processing}>
                    {processing ? "Processing..." : "Submit"}
                </Button>
            </Form>
        </div>
    )
};

export default Comment
