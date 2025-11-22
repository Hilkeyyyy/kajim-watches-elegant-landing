
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/types';
import { useApp } from '@/contexts/AppContext';
import { parsePrice, formatPrice } from '@/utils/priceUtils';
import { FavoriteButton } from '@/components/FavoriteButton';
import { getDisplayBadges } from '@/utils/badgeUtils';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ShoppingCart } from 'lucide-react';
import { useNotifications } from '@/hooks/useNotifications';

interface ProductCardProps {
  product: Product;
  onProductClick?: (id: string) => void;
  onClick?: () => void;
  showBadgesAtBase?: boolean;
  badgeStyle?: 'default' | 'hero';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick, onClick, showBadgesAtBase = false, badgeStyle = 'default' }) => {
  const { addToCart } = useApp();
  const { notifyCartAction } = useNotifications();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleClick = () => {
    if (onProductClick) {
      onProductClick(product.id);
    } else if (onClick) {
      onClick();
    }
  };

  const handleQuickAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: priceDisplay || 'Consulte',
      image: mainImage,
      brand: product.brand
    });
    notifyCartAction('add', product.name);
  };

  const mainImage = (product as any).image_url || product.image || (product.images && product.images[0]) || '/placeholder.svg';
  
  const priceDisplay = typeof product.price === 'string' 
    ? formatPrice(parseFloat(product.price))
    : formatPrice(product.price);
  const originalDisplay = product.original_price
    ? (typeof product.original_price === 'string' ? formatPrice(parseFloat(product.original_price)) : formatPrice(product.original_price))
    : null;

  const isOfferActive = product.original_price && parseFloat(product.original_price.toString()) > parseFloat(product.price.toString());

  return (
    <Card className="group relative w-full max-w-full mx-auto bg-background rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-border/30 will-change-auto"
          style={{
            touchAction: 'pan-y',
            WebkitTouchCallout: 'none',
            WebkitUserSelect: 'none',
            userSelect: 'none'
          }}>
      {/* Área da Imagem - Design sofisticado quadrado */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-muted/20 to-muted/5">
        <div
          className="w-full h-full cursor-pointer group/image"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(true);
          }}
        >
          <img
            src={mainImage}
            alt={`${product.brand} ${product.name}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Badge de Oferta - estilização condicional */}
        {isOfferActive && (
          <div className="absolute top-4 left-4 z-10">
            <div
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide shadow-xl backdrop-blur-xl hover:shadow-2xl transition-all duration-300 border 
                ${badgeStyle === 'hero'
                  ? 'glass-card bg-gradient-to-r from-foreground/70 to-foreground text-background border-foreground/30'
                  : 'bg-gradient-to-r from-primary/90 to-primary text-primary-foreground border-primary/40'}
              `}
            >
              OFERTA
            </div>
          </div>
        )}

        {/* Coração de Favorito */}
        <div className="absolute top-4 right-4 z-10">
          <FavoriteButton 
            productId={product.id} 
            productName={product.name}
            size="md"
            className="bg-white/30 backdrop-blur-sm hover:bg-white/50 shadow-lg border border-white/40 rounded-xl w-11 h-11 lg:w-12 lg:h-12 transition-colors duration-200"
          />
        </div>

        {/* Badge ORIGINAL - estilização condicional */}
        <div className="absolute bottom-4 right-4 z-10">
          <div
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide shadow-xl backdrop-blur-xl hover:shadow-2xl transition-all duration-300 border 
              ${badgeStyle === 'hero'
                ? 'glass-card bg-gradient-to-r from-foreground/70 to-foreground text-background border-foreground/30'
                : 'bg-gradient-to-r from-primary/90 to-primary text-primary-foreground border-primary/40'}
            `}
          >
            ORIGINAL
          </div>
        </div>

        {/* Ícone de Carrinho Flutuante */}
        <div className="absolute bottom-4 left-4 z-10">
          <button
            onClick={handleQuickAddToCart}
            className="bg-primary text-primary-foreground hover:bg-primary/90 p-2.5 rounded-xl shadow-md transition-colors duration-200 border border-primary/30"
            title="Adicionar ao carrinho"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Área de Informações */}
      <CardContent className="p-4 lg:p-5 space-y-3">
        {/* Marca e Badges - Design luxuoso responsivo */}
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] mb-1 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full border border-foreground/30 bg-transparent text-foreground backdrop-blur-sm whitespace-nowrap">
            <span className="notranslate" translate="no">{product.brand}</span>
          </p>
          
          {/* Badges dinâmicos - máximo 2 */}
          {(() => {
            const displayBadges = getDisplayBadges(product, 2);
            return displayBadges.length > 0 && (
              <div className="flex gap-1">
                {displayBadges.map((badge, index) => (
                  <div 
                    key={index}
                    className="text-[10px] sm:text-xs font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 border border-foreground/30 bg-transparent text-foreground whitespace-nowrap"
                  >
                    <span className={badge.length > 8 ? "hidden sm:inline" : ""}>{badge}</span>
                    {badge.length > 8 && (
                      <span className="sm:hidden">{badge.length > 12 ? badge.substring(0, 6) + "..." : badge}</span>
                    )}
                  </div>
                ))}
              </div>
            );
          })()}
        </div>

        {/* Nome do Produto - Tipografia premium */}
          <h3 className="font-serif text-lg lg:text-xl font-bold text-foreground line-clamp-2 leading-tight min-h-[2.5rem] group-hover:text-primary transition-colors duration-300">
            <span className="notranslate" translate="no">{product.name}</span>
          </h3>

        {/* Preços - Design luxuoso */}
        <div className="space-y-1 py-1">
          {isOfferActive && originalDisplay && (
            <p className="text-lg text-muted-foreground line-through font-medium opacity-70">
              {originalDisplay}
            </p>
          )}
          
          <div className="flex items-baseline gap-2">
            <p className="text-2xl lg:text-3xl font-bold text-foreground bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              {priceDisplay || 'Consulte'}
            </p>
          </div>
        </div>

        {/* Descrição breve - Design sofisticado */}
        <p className="text-sm text-muted-foreground line-clamp-1 leading-tight font-medium">
          {product.description || (<>
            Relógio <span className="notranslate" translate="no">{product.brand}</span> original em excelente estado
          </>)}
        </p>

        {/* Botão Ver Detalhes */}
        <div className="pt-4">
          <Button
            variant="outline"
            size="lg"
            className="w-full h-12 font-semibold border-2 border-primary/30 hover:bg-primary hover:text-primary-foreground transition-colors duration-200 rounded-xl"
            asChild
          >
            <Link to={`/produto/${product.id}`}>
              Ver Detalhes
            </Link>
          </Button>
        </div>
      </CardContent>

      {/* Modal para visualização da imagem completa */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-background">
            <img 
              src={mainImage} 
              alt={`${product.brand} ${product.name}`} 
              className="w-full h-auto"
            />
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
};
