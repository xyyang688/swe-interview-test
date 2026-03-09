import React from 'react';
import axios from 'axios';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Container,
  IconButton,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const ProductList = () => {
  const [products, setProducts] = React.useState([]);
  const [error, setError] = React.useState('');
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  //implement the get products function
  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/products`);
      setProducts(response.data);
      setError('');
    } catch (fetchError) {
      setError('Failed to load products. Please try again.');
    }
  };

  //implement the delete function
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/products/${id}`);
      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== id)
      );
    } catch (deleteError) {
      setError('Failed to delete product. Please try again.');
    }
  };

  React.useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Container
      maxWidth="lg"
      sx={{ py: 4, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
    >
      <Typography variant="h4" component="h1" sx={{ textAlign: 'center', mb: 3 }}>
        Product List
      </Typography>

      {error ? (
        <Typography color="error" sx={{ textAlign: 'center', mb: 2 }}>
          {error}
        </Typography>
      ) : null}

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignContent: 'flex-start',
          gap: 3,
          width: '100%',
        }}
      >
        {products.map((product) => (
          <Card key={product.id} sx={{ width: 280, position: 'relative' }}>
            <IconButton
              aria-label={`Delete ${product.name}`}
              onClick={() => handleDelete(product.id)}
              sx={{
                position: 'absolute',
                left: 8,
                top: 8,
                color: 'error.main',
                '&:hover': { bgcolor: 'transparent', color: 'error.dark' },
              }}
            >
              <DeleteIcon />
            </IconButton>
            <CardMedia
              component="img"
              height="180"
              image={product.imageUrl}
              alt={product.name}
            />
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>
                {product.name}
              </Typography>
              <Typography variant="subtitle1" fontWeight={600}>
                ${Number(product.price).toFixed(2)}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {product.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
};

export default ProductList;
