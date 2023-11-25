package com.mengyunzhi.weekReport.config;

import org.springframework.session.web.http.HeaderHttpSessionStrategy;

import javax.servlet.http.HttpServletRequest;

/**
 * Header或是请求参数中的带有token的认证策略
 */
public class HeaderAndParamHttpSessionStrategy extends HeaderHttpSessionStrategy {
    /**
     * header认证关键字名称
     */
    private String headerName = "x-auth-token";

    @Override
    public String getRequestedSessionId(HttpServletRequest request) {
        String token = request.getHeader(headerName);
        return (token != null && !token.isEmpty()) ? token : request.getParameter(this.headerName);
    }
}
