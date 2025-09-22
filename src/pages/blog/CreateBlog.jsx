import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const CreateBlog = () => {
    // State variables for form fields
    const [title, setTitle] = useState("");
    const [postImg, setPostImg] = useState("");
    const [category, setCategory] = useState("");
    const [tags, setTags] = useState("");
    const [content, setContent] = useState("");

    // State variables for errors
    const [titleError, setTitleError] = useState("");
    const [postImgError, setPostImgError] = useState("");
    const [categoryError, setCategoryError] = useState("");
    const [contentError, setContentError] = useState("");

    // State variable for processing
    const [processing, setProcessing] = useState(false);

    // Clear form data
    const clearForm = () => {
        setTitle("");
        setPostImg("");
        setCategory("");
        setTags("");
        setContent("");
        setTitleError("");
        setPostImgError("");
        setCategoryError("");
        setContentError("");
    };

    // Form validation
    const validateForm = () => {
        let isValid = true;

        if (title.length < 5 || title.length > 100) {
            setTitleError("Title must be between 5 and 100 characters.");
            isValid = false;
        } else {
            setTitleError("");
        }

        if (!postImg.trim()) {
            setPostImgError("Image URL is required.");
            isValid = false;
        } else {
            setPostImgError("");
        }

        if (!category.trim()) {
            setCategoryError("Category is required.");
            isValid = false;
        } else {
            setCategoryError("");
        }

        if (content.length < 20) {
            setContentError("Content must be at least 20 characters.");
            isValid = false;
        } else {
            setContentError("");
        }

        return isValid;
    };

    // handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        const tagsList = tags.split(',').map(tag => tag.trim());

        // create an object to hold the form data
        const formData = {
            title,
            postImg,
            category,
            tags: tagsList,
            content,
        };

        // submit data to the server
        try {
            setProcessing(true);
            const apiUrl = "http://localhost:3090/posts/create-post";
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
                console.log("Post created successfully", data);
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
        <div className="container mt-5">
            <h1 className="text-center text-primary mb-5">Add New Blog Post Here</h1>

            <div>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="title">
                        <Form.Label>Blog Title:</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter blog title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        {titleError && <Form.Text className="text-danger">{titleError}</Form.Text>}
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="postImg">
                        <Form.Label>Blog Image URL:</Form.Label>
                        <Form.Control
                            type="url"
                            placeholder="Enter blog image URL"
                            value={postImg}
                            onChange={(e) => setPostImg(e.target.value)}
                        />
                        {postImgError && <Form.Text className="text-danger">{postImgError}</Form.Text>}
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="category">
                        <Form.Label>Category</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                        {categoryError && <Form.Text className="text-danger">{categoryError}</Form.Text>}
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="tags">
                        <Form.Label>Blog Tags</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter blog tags"
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="content">
                        <Form.Label>Content</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={6}
                            placeholder="Enter your content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                        {contentError && <Form.Text className="text-danger">{contentError}</Form.Text>}
                    </Form.Group>

					<Button variant="primary" type="submit">
						{processing ? "Processing..." : "Add Post"}
					</Button>
                </Form>
            </div>
        </div>
    );
};

export default CreateBlog;
