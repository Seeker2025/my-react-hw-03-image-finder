// import SimpleLightbox from "simplelightbox";
// import "simplelightbox/dist/simple-lightbox.min.css";
import PropTypes from 'prop-types';

import React, { Component } from 'react';

import { 
                                Gallery,
                                ImageGalleryItem,
                                ImageGalleryItemImage,
                                Button,
                                BoxForButton    
        }   from './ImageGallery.styled';

 import { Modal } from '../Modal/Modal';

export class ImageGallery extends Component{
    state = {
        showModal: false,
        bigUrl: '',
    };

    getImage = e => {
    this.setState(
        { bigUrl: e.target.dataset.largeimg },
        () =>{
                console.log(this.state.bigUrl)
                this.toggleModal()
        }
        
    );
    
    };

    toggleModal = () => {
    this.setState(({ showModal }) => ({ showModal: !showModal,}),
    ()=>console.log('showModal:', this.state.showModal)
    
        )
    };

    render(){
        const { arr, toPlusOne, page, totalHits } = this.props;
    return (
        <>
       
            <Gallery>
                { 
                arr.map(itm=>(
                    <ImageGalleryItem  key = {itm.id}>

                                <ImageGalleryItemImage
                                    data-largeimg = {itm.largeImageURL}
                                    src={itm.webformatURL}
                                    alt={
                                        itm.name
                                        ?
                                        itm.name.split(', ')[0]
                                        :
                                        `Unfortunately there's no alt here`
                                        }
                                    onClick={this.getImage}
                                />  
               
                    </ImageGalleryItem >
        
                ))
                }
            {/* {console.log('length',arr.length)}  */}
            </Gallery> 

        <BoxForButton>            
            {
            Math.ceil(totalHits / 12) > page
            &&
            <Button onClick={toPlusOne}>Next</Button>
            }
        </BoxForButton>     

            {this.state.showModal
            &&
            <Modal 
            big =       {this.state.bigUrl}
            toClose =   {this.toggleModal}
            />
            }    
        </>
    )
}
}

ImageGallery.propTypes = {
    arr: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            webformatURL: PropTypes.string.isRequired,
            largeImageURL: PropTypes.string.isRequired,
        }).isRequired
    ).isRequired,
    toPlusOne: PropTypes.func.isRequired,
}