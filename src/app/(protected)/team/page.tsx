"use client";

import { useEffect, useState } from "react";

interface User {
  fullName: string;
  status: string;
  email: string;
  role: string;
  userId: number;
}

interface Workspace {
  city: string;
  name: string;
  cnpj: string;
  workspaceId: number;
  users: User[];
  state: string;
}

export default function TeamPage() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/workspaces/listUsers");
        if (!response.ok) {
          throw new Error("Erro ao carregar usuários");
        }
        const data = await response.json();
        setWorkspaces(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro desconhecido");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const getRoleLabel = (role: string) => {
    const roleLabels: { [key: string]: string } = {
      SYSTEM_ADMIN: "Administrador do Sistema",
      MAYOR_ACCESS: "Acesso de Prefeito",
      ENGINEER: "Engenheiro",
      MASTER_BUILDER: "Mestre de Obra",
      WORKER: "Trabalhador",
      MEMBER: "Membro"
    };
    return roleLabels[role] || role;
  };

  const getStatusLabel = (status: string) => {
    return status === "active" ? "Ativo" : "Inativo";
  };

  const getStatusColor = (status: string) => {
    return status === "active" 
      ? "bg-green-100 text-green-800" 
      : "bg-red-100 text-red-800";
  };

  const handleViewProjects = (userId: number) => {
    console.log("Ver projetos do usuário:", userId);
  };

  const handleEditUser = (userId: number) => {
    console.log("Editar usuário:", userId);
  };

  const handleInviteUser = () => {
    console.log("Convidar usuário");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-[#5A6B95]">Carregando usuários...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-red-600">Erro: {error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-4 lg:space-y-6">
      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-[#0F1E42]">Minha Equipe</h1>
        <p className="text-sm text-[#5A6B95] mt-2">Gerencie sua equipe aqui.</p>
      </div>

      <div className="space-y-4">
        {workspaces.map((workspace) => (
          <div key={workspace.workspaceId} className="bg-white rounded-lg shadow-sm border border-gray-200">
            <details className="group">
              <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                <div>
                  <h3 className="text-lg font-semibold text-[#0F1E42]">{workspace.name}</h3>
                  <p className="text-sm text-[#5A6B95]">
                    {workspace.city}, {workspace.state} • {workspace.users.length} usuário{workspace.users.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-[#5A6B95] transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </summary>
              
              <div className="px-4 lg:px-6 pb-6">
                {/* Desktop Table */}
                <div className="hidden lg:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-[#0F1E42]">Nome Completo</th>
                        <th className="text-left py-3 px-4 font-semibold text-[#0F1E42]">Email</th>
                        <th className="text-left py-3 px-4 font-semibold text-[#0F1E42]">Função</th>
                        <th className="text-left py-3 px-4 font-semibold text-[#0F1E42]">Status</th>
                        <th className="text-center py-3 px-4 font-semibold text-[#0F1E42]">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {workspace.users.map((user) => (
                        <tr key={user.userId} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-[#0F1E42] font-medium">{user.fullName}</td>
                          <td className="py-3 px-4 text-[#5A6B95]">{user.email}</td>
                          <td className="py-3 px-4 text-[#5A6B95]">{getRoleLabel(user.role)}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                              {getStatusLabel(user.status)}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleViewProjects(user.userId)}
                                className="p-2 text-[#5A6B95] hover:text-[#d7312c] hover:bg-red-50 rounded-lg transition-colors"
                                title="Ver projetos"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                              </button>
                              <button
                                onClick={() => handleEditUser(user.userId)}
                                className="p-2 text-[#5A6B95] hover:text-[#d7312c] hover:bg-red-50 rounded-lg transition-colors"
                                title="Editar usuário"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="lg:hidden space-y-3">
                  {workspace.users.map((user) => (
                    <div key={user.userId} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-semibold text-[#0F1E42] text-sm">{user.fullName}</h4>
                          <p className="text-xs text-[#5A6B95] mt-1">{user.email}</p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col space-y-1">
                            <span className="text-xs text-[#5A6B95]">{getRoleLabel(user.role)}</span>
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium w-fit ${getStatusColor(user.status)}`}>
                              {getStatusLabel(user.status)}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewProjects(user.userId)}
                              className="p-2 text-[#5A6B95] hover:text-[#d7312c] hover:bg-red-50 rounded-lg transition-colors"
                              title="Ver projetos"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleEditUser(user.userId)}
                              className="p-2 text-[#5A6B95] hover:text-[#d7312c] hover:bg-red-50 rounded-lg transition-colors"
                              title="Editar usuário"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </details>
          </div>
        ))}
      </div>

      {workspaces.length === 0 && (
        <div className="text-center py-12">
          <div className="text-lg text-[#5A6B95]">Nenhum workspace encontrado</div>
        </div>
      )}

      {/* Botão de Convidar - Fixed no canto inferior direito */}
      <button
        onClick={handleInviteUser}
        className="fixed bottom-4 right-4 lg:bottom-6 lg:right-6 bg-[#d7312c] hover:bg-[#c42c28] text-white p-3 lg:p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 z-40"
        title="Convidar usuário"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        <span className="hidden sm:inline font-medium">Convidar</span>
      </button>
    </div>
  );
}



