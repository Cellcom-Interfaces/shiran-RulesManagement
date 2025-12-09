import { useState } from 'react';
import { Trash2, Edit, Plus, X, Check } from 'lucide-react';

const RulesManagement = () => {
  const [rules, setRules] = useState([
    {
      id: 1,
      field: 'תאריך הוצאת פק"ע',
      activityType: '',
      orderType: 'תמסורת',
      serviceType: 'חדש',
      value: '1',
      comment: 'חוק ברירת מחדל עבור הזמנות חדשות',
    },
    {
      id: 2,
      field: 'תאריך הפעלה מתוכנן',
      activityType: 'סוג פעילות',
      orderType: 'סנטריקס',
      serviceType: 'שדרוג',
      value: '0',
      comment: 'השבתת חוק עבור שדרוגים',
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [notification, setNotification] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [formData, setFormData] = useState({
    field: '',
    activityType: '',
    orderType: '',
    serviceType: '',
    value: '',
  });

  const fieldOptions = ['תאריך הוצאת פק"ע', 'תאריך הפעלה מתוכנן'];
  const activityTypeOptions = ['שדרוג מרחוק', 'שינוי מרחוק', 'הפעלה מרחוק'];
  const orderTypeOptions = ['תמסורת', 'סנטריקס', 'PRI', 'sip'];
  const serviceTypeOptions = ['חדש', 'העתקה', 'שדרוג'];

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = () => {
    if (
      !formData.field ||
      !formData.orderType ||
      !formData.serviceType ||
      !formData.value
    ) {
      showNotification('יש למלא את כל השדות החובה', 'error');
      return;
    }

    if (editingRule) {
      setRules(
        rules.map((rule) =>
          rule.id === editingRule.id ? { ...formData, id: rule.id } : rule
        )
      );
      showNotification('החוק עודכן בהצלחה');
    } else {
      setRules([...rules, { ...formData, id: Date.now() }]);
      showNotification('החוק נוסף בהצלחה');
    }

    resetForm();
  };

  const handleEdit = (rule) => {
    setEditingRule(rule);
    setFormData(rule);
    setShowForm(true);
  };

  const handleDeleteClick = (rule) => {
    setDeleteConfirm(rule);
  };

  const confirmDelete = () => {
    setRules(rules.filter((r) => r.id !== deleteConfirm.id));
    showNotification('החוק נמחק בהצלחה');
    setDeleteConfirm(null);
  };

  const resetForm = () => {
    setFormData({
      field: '',
      activityType: '',
      orderType: '',
      serviceType: '',
      value: '',
    });
    setShowForm(false);
    setEditingRule(null);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getFieldCounts = () => {
    const counts = {};
    rules.forEach((rule) => {
      const value = parseFloat(rule.value) || 0;
      counts[rule.field] = (counts[rule.field] || 0) + value;
    });
    return counts;
  };

  const fieldCounts = getFieldCounts();

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">ניהול חוקים</h1>

        {notification && (
          <div
            className={`fixed top-4 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 ${
              notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
            } text-white`}
          >
            <Check className="w-5 h-5" />
            {notification.message}
          </div>
        )}

        {deleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                אישור מחיקה
              </h3>
              <p className="text-gray-600 mb-6">
                האם אתה בטוח שברצונך למחוק את החוק?
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  ביטול
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  מחק
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-700">
              חוקים קיימים
            </h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:opacity-90 transition"
              style={{ backgroundColor: 'rgb(150, 49, 255)' }}
            >
              <Plus className="w-5 h-5" />
              הוסף חוק חדש
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                    שדה
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                    סוג הזמנה
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                    סוג שירות
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                    סוג פעילות
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                    ערך החוק
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                    פעולות
                  </th>
                </tr>
              </thead>
              <tbody>
                {rules.map((rule) => (
                  <tr key={rule.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {rule.field}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {rule.orderType}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {rule.serviceType}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {rule.activityType || '-'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {rule.value}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(rule)}
                          className="p-2 hover:bg-purple-50 rounded"
                          style={{ color: 'rgb(150, 49, 255)' }}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(rule)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex gap-8 text-sm">
              {fieldOptions.map((field) => (
                <div key={field} className="flex items-center gap-2">
                  <span className="text-gray-600">{field}:</span>
                  <span className="font-semibold text-gray-800">
                    {fieldCounts[field] || 0}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-700">
                  {editingRule ? 'עריכת חוק' : 'הוספת חוק חדש'}
                </h2>
                <button
                  onClick={resetForm}
                  className="p-2 hover:bg-gray-100 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        שדה <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.field}
                        onChange={(e) =>
                          handleInputChange('field', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">בחר שדה</option>
                        {fieldOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        סוג הזמנה <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.orderType}
                        onChange={(e) =>
                          handleInputChange('orderType', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">בחר סוג הזמנה</option>
                        {orderTypeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        סוג שירות <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) =>
                          handleInputChange('serviceType', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">בחר סוג שירות</option>
                        {serviceTypeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {formData.field === 'תאריך הפעלה מתוכנן' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          סוג פעילות
                        </label>
                        <select
                          value={formData.activityType}
                          onChange={(e) =>
                            handleInputChange('activityType', e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">בחר סוג פעילות</option>
                          {activityTypeOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ערך החוק <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.value}
                        onChange={(e) =>
                          handleInputChange('value', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="לדוגמה: 1"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end pt-4">
                    <button
                      onClick={resetForm}
                      className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                    >
                      ביטול
                    </button>
                    <button
                      onClick={handleSubmit}
                      className="px-6 py-2 text-white rounded-lg hover:opacity-90 transition"
                      style={{ backgroundColor: 'rgb(150, 49, 255)' }}
                    >
                      {editingRule ? 'עדכן חוק' : 'הוסף חוק'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RulesManagement;
