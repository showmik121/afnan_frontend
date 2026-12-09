import { useCart } from '../context/CartContext.jsx';
import { imgFor, sizeLabel, skuOf } from '../data/products.js';

export default function Toast() {
  const { toast, hideToast, openDrawer } = useCart();
  const sku = toast && skuOf(toast.key);
  return (
    <div className={`toast${sku ? ' on' : ''}`} role="status" aria-live="polite">
      {sku && (
        <>
          <img src={imgFor(sku.p, sku.s)} alt="" />
          <span><b>{sku.p.name}</b> · {sizeLabel(sku.s)} added</span>
          <button onClick={() => { hideToast(); openDrawer(); }}>View cart</button>
        </>
      )}
    </div>
  );
}
