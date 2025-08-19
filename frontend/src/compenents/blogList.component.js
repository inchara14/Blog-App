import React, { Component } from "react";
import axios from "axios";
import {
    Card,
    CardImg,
    CardBody,
    CardSubtitle,
    CardTitle,
    CardImgOverlay,
    CardText,
    Button,
    CardFooter,
    Modal,
    ModalBody,
    ModalHeader,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Input,
} from "reactstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faHeart } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import ReactLoading from "react-loading";

class Blog extends Component {
    constructor(props) {
        super(props);
        this.state = {
            liked: false,
            likes: this.props.blog.likes.length,
        };
        this.toggleLike = this.toggleLike.bind(this);
    }

    toggleLike() {
        !this.state.liked
            ? axios
                  .put(`/api/blogs/${this.props.blog._id}/like`)
                  .then((res) => {
                      this.setState({
                          liked: true,
                          likes: res.data.likes.length,
                      });
                  })
                  .catch((err) => console.log(err.response))
            : axios
                  .put(`/api/blogs/${this.props.blog._id}/unlike`)
                  .then((res) => {
                      this.setState({
                          liked: false,
                          likes: res.data.likes.length,
                      });
                  })
                  .catch((err) => console.log(err.response));
    }

    componentDidMount() {
        try {
            for (let user of this.props.blog.likes)
                if (user.id === this.props.user._id) {
                    this.setState({
                        liked: true,
                    });
                    break;
                }
        } catch (e) {
            console.log(e);
        }
    }

    render() {
        const blog = this.props.blog;

        return (
            <div className='col-12 col-md-6 col-lg-4 col-xl-3 mb-4' key={blog._id}>
                <Card className='h-100 d-flex flex-column' id='cards'>
                    <div style={{ position: "relative" }}>
                        <CardImg
                            top
                            width='100%'
                            src="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.proideators.com%2Fblog%2Fhow-to-make-your-career-as-a-food-blogger-in-india%2F&psig=AOvVaw3GtQflkZFGQmbqqBRMhGAF&ust=1748070569588000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCOjbtr6EuY0DFQAAAAAdAAAAABAE"
                            alt='Blog cover'
                            className='img-fluid'
                        />
                        <CardImgOverlay>
                            <h3>
                                <FontAwesomeIcon className='text-danger' icon={faHeart} />{" "}
                                {this.state.likes}
                            </h3>
                        </CardImgOverlay>
                    </div>

                    <CardBody className='d-flex flex-column'>
                        <CardTitle className='text-primary'>
                            <h5 className='d-flex justify-content-between align-items-center'>
                                {blog.title}
                                <span onClick={this.toggleLike} style={{ cursor: "pointer" }}>
                                    <FontAwesomeIcon
                                        icon={faHeart}
                                        className={this.state.liked ? "text-danger" : ""}
                                        style={{
                                            color: this.state.liked ? "red" : "rgba(0,0,0,0.2)",
                                        }}
                                    />
                                </span>
                            </h5>
                        </CardTitle>
                        <CardSubtitle className='mb-2 text-muted'>
                            - <em>@{blog.author?.username || "unknown"}</em>
                        </CardSubtitle>
                        <CardText>
                            {blog.body.substring(0, 70)}
                            {" ..."}
                        </CardText>
                        <Link
                            to={{
                                pathname: `/blog/${blog._id}`,
                                blog: { blog },
                            }}
                            className='mt-auto text-decoration-none'>
                            <Button size='sm' color='success'>
                                Read More
                            </Button>
                        </Link>
                    </CardBody>

                    {blog.date && (
                        <CardFooter className='small'>
                            <FontAwesomeIcon icon={faCalendar} className='mr-2' />
                            {new Intl.DateTimeFormat("en-US", {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                                hour: "numeric",
                                minute: "numeric",
                            }).format(Date.parse(blog.date))}
                        </CardFooter>
                    )}
                </Card>
            </div>
        );
    }
}

const Blogs = ({ blogs, user, setUser }) => {
    return (
        <>
            {blogs.map((blog) => (
                <Blog key={blog._id} blog={blog} user={user} setUser={setUser} />
            ))}
        </>
    );
};

export default class blogList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            blogs: null,
            isModalOpen: false,
            title: "",
            body: "",
            image: "",
            user: null,
        };
        this.toggleModal = this.toggleModal.bind(this);
        this.onbodyChange = this.onbodyChange.bind(this);
        this.ontitleChange = this.ontitleChange.bind(this);
        this.onimgChange = this.onimgChange.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
    }

    componentDidMount() {
        axios
            .get("api/users/current")
            .then((res) => {
                this.setState({ user: res.data.user });

                axios
                    .get("/api/blogs")
                    .then(({ data }) => {
                        const blogs = Array.isArray(data.blogs) ? data.blogs : data;
                        blogs.sort((a, b) => b.likes.length - a.likes.length);
                        this.setState({ blogs });
                    })
                    .catch((err) => {
                        if (err.response?.data?.err === "Not Logged in")
                            window.location = "/login";
                    });
            })
            .catch((err) => console.log(err.response?.data));
    }

    ontitleChange(e) {
        this.setState({ title: e.target.value });
    }

    onbodyChange(e) {
        this.setState({ body: e.target.value });
    }

    onimgChange(e) {
        this.setState({ image: e.target.value });
    }

    onSubmit(e) {
        e.preventDefault();
        const blog = {
            title: this.state.title,
            body: this.state.body,
            image: this.state.image,
        };
        axios
            .post("/api/blogs", blog)
            .then(() => {
                // Refetch blogs list after adding new blog
                axios
                    .get("/api/blogs")
                    .then(({ data }) => {
                        const blogs = Array.isArray(data.blogs) ? data.blogs : data;
                        blogs.sort((a, b) => b.likes.length - a.likes.length);
                        this.setState({
                            blogs,
                            title: "",
                            body: "",
                            image: "",
                        });
                    });
            })
            .catch((err) => console.log(err.response));

        this.toggleModal();
    }

    toggleModal() {
        this.setState((prevState) => ({
            isModalOpen: !prevState.isModalOpen,
        }));
    }

    render() {
        return (
            <div>
                <Button
                    color='danger'
                    onClick={this.toggleModal}
                    style={{ marginLeft: "15vw", marginTop: "2vh", width: "70vw" }}>
                    Add a BLOG
                </Button>

                <div
                    className='row pt-4 justify-content-center'
                    style={{ marginLeft: "5vw", width: "90vw" }}>
                    {this.state.blogs ? (
                        <Blogs
                            blogs={this.state.blogs}
                            user={this.state.user}
                            setUser={this.props.setUser}
                        />
                    ) : (
                        <ReactLoading
                            type={"spin"}
                            color={"orange"}
                            height={"100vh"}
                            width={"40%"}
                            className='loading'
                        />
                    )}
                </div>

                <Modal isOpen={this.state.isModalOpen} fade={false} toggle={this.toggleModal}>
                    <ModalHeader toggle={this.toggleModal}>Add a blog</ModalHeader>
                    <Form onSubmit={this.onSubmit}>
                        <ModalBody>
                            <FormGroup>
                                <Label htmlFor='title'>Title</Label>
                                <Input type='text' id='title' value={this.state.title} onChange={this.ontitleChange} />
                            </FormGroup>
                            <FormGroup>
                                <Label htmlFor='imageURL'>Image URL</Label>
                                <Input type='text' id='imageURL' value={this.state.image} onChange={this.onimgChange} />
                            </FormGroup>
                            <FormGroup>
                                <Label htmlFor='body'>Body</Label>
                                <Input type='textarea' id='body' value={this.state.body} onChange={this.onbodyChange} />
                            </FormGroup>
                        </ModalBody>
                        <ModalFooter>
                            <Button type='submit' value='submit' color='primary'>
                                Add BLOG
                            </Button>
                        </ModalFooter>
                    </Form>
                </Modal>
            </div>
        );
    }
}
